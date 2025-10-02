const _extensions = ['HMI'];
const _timeout = 1000;

function onControlReady(callback) {
    if (window.ArrowControl) {
        callback(window.ArrowControl);
        return;
    }

    const handler = function (evt) {
        window.removeEventListener('ArrowControlReady', handler);
        if (window.ArrowControl) {
            callback(window.ArrowControl, evt && evt.detail);
        }
    };

    window.addEventListener('ArrowControlReady', handler);
}

function applyToControl(fn) {
    onControlReady(function (control, detail) {
        try {
            fn(control, detail);
        } catch (error) {
            console.error('CWC_Arrow: control invocation failed', error);
        }
    });
}

function normalizeDirection(value) {
    if (value === undefined || value === null) {
        return null;
    }

    const key = String(value).trim().toLowerCase();
    return key === 'up' || key === 'down' || key === 'zero' ? key : null;
}

function normalizeType(value) {
    if (value === undefined || value === null) {
        return null;
    }

    const key = String(value).trim().toLowerCase();
    return key === 'blue' || key === 'yellow' ? key : null;
}

const UnifiedInterface = (function () {
    const DEFAULTS = {
        direction: 'down',
        type: 'blue'
    };

    const latest = {
        direction: DEFAULTS.direction,
        type: DEFAULTS.type
    };

    function setLocalDirection(rawValue, options) {
        const normalized = normalizeDirection(rawValue) || DEFAULTS.direction;
        const force = options && options.force === true;

        if (!force && normalized === latest.direction) {
            return latest.direction;
        }

        latest.direction = normalized;

        applyToControl(function (control) {
            if (!control || typeof control.setDirection !== 'function') {
                return;
            }

            const controlOptions = {};
            if (options) {
                if (Object.prototype.hasOwnProperty.call(options, 'propagate')) {
                    controlOptions.propagate = options.propagate;
                }
                if (Object.prototype.hasOwnProperty.call(options, 'force')) {
                    controlOptions.force = options.force;
                }
                if (options.reason) {
                    controlOptions.reason = options.reason;
                }
            }

            if (!controlOptions.reason) {
                controlOptions.reason = 'unified-interface';
            }

            control.setDirection(normalized, controlOptions);
        });

        return latest.direction;
    }

    function setLocalType(rawValue, options) {
        const normalized = normalizeType(rawValue) || DEFAULTS.type;
        const force = options && options.force === true;

        if (!force && normalized === latest.type) {
            return latest.type;
        }

        latest.type = normalized;

        applyToControl(function (control) {
            if (!control || typeof control.setType !== 'function') {
                return;
            }

            const controlOptions = {};
            if (options) {
                if (Object.prototype.hasOwnProperty.call(options, 'propagate')) {
                    controlOptions.propagate = options.propagate;
                }
                if (Object.prototype.hasOwnProperty.call(options, 'force')) {
                    controlOptions.force = options.force;
                }
                if (options.reason) {
                    controlOptions.reason = options.reason;
                }
            }

            if (!controlOptions.reason) {
                controlOptions.reason = 'unified-interface';
            }

            control.setType(normalized, controlOptions);
        });

        return latest.type;
    }

    function initialize() {
        let initialDirection = latest.direction;
        let initialType = latest.type;

        if (window.WebCC && WebCC.Properties) {
            if (WebCC.Properties.direction !== undefined) {
                initialDirection = WebCC.Properties.direction;
            }
            if (WebCC.Properties.type !== undefined) {
                initialType = WebCC.Properties.type;
            }
        }

        setLocalDirection(initialDirection, { propagate: false, reason: 'initialize', force: true });
        setLocalType(initialType, { propagate: false, reason: 'initialize', force: true });
    }

    function setProps(data) {
        if (!data || !data.key) {
            return;
        }

        const key = String(data.key).toLowerCase();
        
        if (key === 'direction') {
            let value = data.value;

            if ((value === undefined || value === null) && window.WebCC && WebCC.Properties) {
                value = WebCC.Properties.direction;
            }

            setLocalDirection(value, { propagate: false, reason: 'property-change' });
        } else if (key === 'type') {
            let value = data.value;

            if ((value === undefined || value === null) && window.WebCC && WebCC.Properties) {
                value = WebCC.Properties.type;
            }

            setLocalType(value, { propagate: false, reason: 'property-change' });
        }
    }

    const contract = {
        methods: {
            setDirection: function (payload) {
                let direction = payload;
                const options = { reason: 'host-method' };

                if (payload && typeof payload === 'object') {
                    if (payload.direction !== undefined) {
                        direction = payload.direction;
                    } else if (payload.value !== undefined) {
                        direction = payload.value;
                    }

                    if (payload.hasOwnProperty('propagate')) {
                        options.propagate = payload.propagate;
                    }

                    if (payload.hasOwnProperty('force')) {
                        options.force = payload.force;
                    }

                    if (payload.reason) {
                        options.reason = payload.reason;
                    }
                }

                setLocalDirection(direction, options);
            },
            setType: function (payload) {
                let type = payload;
                const options = { reason: 'host-method' };

                if (payload && typeof payload === 'object') {
                    if (payload.type !== undefined) {
                        type = payload.type;
                    } else if (payload.value !== undefined) {
                        type = payload.value;
                    }

                    if (payload.hasOwnProperty('propagate')) {
                        options.propagate = payload.propagate;
                    }

                    if (payload.hasOwnProperty('force')) {
                        options.force = payload.force;
                    }

                    if (payload.reason) {
                        options.reason = payload.reason;
                    }
                }

                setLocalType(type, options);
            }
        },
        events: {},
        properties: {
            direction: DEFAULTS.direction,
            type: DEFAULTS.type
        }
    };

    return {
        Local: {
            initialize: initialize,
            setProps: setProps
        },
        HostListener: contract
    };
})();

const unifiedInterfaceInit = function () {
    UnifiedInterface.Local.initialize();

    if (!window.WebCC) {
        return;
    }

    if (WebCC.onPropertyChanged && typeof WebCC.onPropertyChanged.subscribe === 'function') {
        WebCC.onPropertyChanged.subscribe(UnifiedInterface.Local.setProps);
    }

    if (WebCC.Properties && UnifiedInterface.HostListener && UnifiedInterface.HostListener.properties) {
        Object.keys(UnifiedInterface.HostListener.properties).forEach(function (key) {
            UnifiedInterface.Local.setProps({ key: key, value: WebCC.Properties[key] });
        });
    }
};