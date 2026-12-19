/**
 * 首场景脚本传输加速
 */
export default class Boost {
    /**
     * 在 Creator 开始加载项目脚本前安装一次性加速入口
     * @param {string} url 当前编译轮次的合并包地址
     * @param {number} timeout 合并请求等待上限，单位为毫秒
     * @param {number} lifetime 首场景拦截保留上限，单位为毫秒
     */
    static start(url, timeout, lifetime) {
        if (!url) {
            return;
        }
        const install = () => {
            const system = Reflect.get(window, "System");
            if (!Boost.isLoader(system)) {
                return;
            }
            Boost.install(system, url, timeout, lifetime);
        };
        if (document.readyState === "complete") {
            install();
        }
        else {
            window.addEventListener("load", install, { capture: true, once: true });
        }
    }
    /**
     * 检查 SystemJS 实例化能力
     * @param {unknown} value 浏览器全局加载器
     * @returns {boolean} 是否存在原生实例化方法
     */
    static isLoader(value) {
        return !!value && typeof value === "object" && "instantiate" in value && typeof value.instantiate === "function";
    }
    /**
     * 拦截当前页面的首场景加载并在结束后恢复
     * @param {SystemLoader} system 原生模块加载器
     * @param {string} url 当前轮次的合并包地址
     * @param {number} timeout 等待上限，单位为毫秒
     * @param {number} lifetime 首场景拦截保留上限，单位为毫秒
     */
    static install(system, url, timeout, lifetime) {
        const original = system.instantiate;
        let loading;
        let registered;
        let isActive = true;
        let frame = 0;
        const deadline = window.setTimeout(release, lifetime);
        /**
         * 清理本次拦截并放弃未使用的模块
         */
        function release() {
            isActive = false;
            clearTimeout(deadline);
            cancelAnimationFrame(frame);
            window.removeEventListener("pagehide", release);
            if (system.instantiate === instantiate) {
                system.instantiate = original;
            }
            registered?.clear();
            registered = undefined;
            loading = undefined;
        }
        /**
         * 首场景出现后不再拦截后续动态加载
         */
        function checkScene() {
            if (window.cc?.director?.getScene?.()) {
                release();
                return;
            }
            if (isActive) {
                frame = requestAnimationFrame(checkScene);
            }
        }
        /**
         * 使用合并包中对应的模块注册，否则执行原生加载
         * @param {string} id 模块地址
         * @param {string} parent 引用模块地址
         * @returns {Promise<unknown>} 原生模块注册定义
         */
        async function instantiate(id, parent) {
            const target = new URL(id, location.href);
            if (isActive && target.origin === location.origin && !target.search && !target.hash
                && /^\/scripting\/x\/chunks\/[a-f0-9]{2}\/[a-f0-9]{40}\.js$/.test(target.pathname)) {
                loading ?? (loading = Boost.load(url, timeout));
                const definitions = await loading;
                if (!isActive) {
                    definitions?.clear();
                    return original.call(this, id, parent);
                }
                registered = definitions;
                const definition = definitions?.get(target.pathname);
                if (isActive && Array.isArray(definition) && Array.isArray(definition[0]) && typeof definition[1] === "function") {
                    definitions?.delete(target.pathname);
                    return definition;
                }
                if (!definitions) {
                    release();
                }
            }
            return original.call(this, id, parent);
        }
        system.instantiate = instantiate;
        window.addEventListener("pagehide", release, { once: true });
        frame = requestAnimationFrame(checkScene);
    }
    /**
     * 加载合并包并限制等待时间
     * @param {string} url 当前编译轮次的合并包地址
     * @param {number} timeout 等待上限，单位为毫秒
     * @returns {Promise<Map<string, unknown> | undefined>} 模块注册表或空值
     */
    static load(url, timeout) {
        return new Promise(resolve => {
            let isExpired = false;
            const timer = window.setTimeout(() => {
                isExpired = true;
                resolve(undefined);
            }, timeout);
            import(url).then((module) => {
                clearTimeout(timer);
                const definitions = module.default instanceof Map ? module.default : undefined;
                if (isExpired) {
                    definitions?.clear();
                    return;
                }
                resolve(definitions);
            }, () => {
                clearTimeout(timer);
                resolve(undefined);
            });
        });
    }
}
