struct U {
    u: array<vec4<f32>, 32>,
}

struct FragmentOutput {
    @location(0) frag: vec4<f32>,
}

@group(0) @binding(0) 
var<uniform> global: U;
var<private> vUV_1: vec2<f32>;
var<private> frag: vec4<f32>;
@group(0) @binding(1) 
var sTex: sampler;
@group(0) @binding(2) 
var texSlot0_: texture_2d<f32>;

fn readCol(p: vec2<f32>) -> vec3<f32> {
    var p_1: vec2<f32>;

    p_1 = p;
    let _e8 = p_1;
    let _e10 = p_1;
    let _e13 = p_1;
    let _e18 = global.u[1];
    let _e28 = textureSampleLevel(texSlot0_, sTex, clamp(vec2<f32>(_e8.x, mix(_e10.y, (1f - _e13.y), _e18.w)), vec2(0f), vec2(1f)), 0f);
    return _e28.xyz;
}

fn tonemap(v: vec3<f32>) -> vec3<f32> {
    var v_1: vec3<f32>;

    v_1 = v;
    let _e8 = v_1;
    let _e10 = v_1;
    let _e16 = v_1;
    let _e18 = v_1;
    return pow(clamp(((_e8 * ((2.51f * _e10) + vec3(0.03f))) / ((_e16 * ((2.43f * _e18) + vec3(0.59f))) + vec3(0.14f))), vec3(0f), vec3(1f)), vec3(0.454545f));
}

fn main_1() {
    var pos: vec2<f32>;
    var res: vec2<f32>;
    var offset: vec2<f32> = vec2(0f);
    var spec: f32 = 0f;
    var i: i32 = 0i;
    var rect: vec4<f32>;
    var d: vec2<f32>;
    var r: f32;
    var q: vec2<f32>;
    var s: f32;
    var norm: vec2<f32>;
    var edge: f32;
    var p_2: vec2<f32>;
    var v_2: vec3<f32>;
    var a: vec2<f32>;
    var b: vec2<f32>;
    var n: vec3<f32>;
    var g: vec3<f32> = vec3(0f);
    var i_1: i32 = 0i;
    var t: f32;
    var v2_: vec2<f32>;
    var film: f32;

    let _e6 = vUV_1;
    let _e9 = vUV_1;
    let _e15 = global.u[0];
    pos = (vec2<f32>(_e6.x, (1f - _e9.y)) * _e15.xy);
    let _e22 = global.u[0];
    res = (vec2(1f) / _e22.xy);
    loop {
        let _e34 = i;
        if !((_e34 < 18i)) {
            break;
        }
        {
            let _e41 = i;
            let _e45 = global.u[2];
            if (f32(_e41) >= _e45.w) {
                break;
            }
            let _e49 = i;
            let _e52 = global.u[(8i + _e49)];
            rect = _e52;
            let _e54 = pos;
            let _e55 = rect;
            d = (_e54 - _e55.xy);
            let _e61 = global.u[2];
            let _e63 = rect;
            let _e65 = rect;
            r = min(_e61.z, min(_e63.z, _e65.w));
            let _e70 = d;
            let _e72 = rect;
            let _e75 = r;
            q = ((abs(_e70) - _e72.zw) + vec2(_e75));
            let _e79 = q;
            let _e84 = q;
            let _e86 = q;
            let _e92 = r;
            s = ((length(max(_e79, vec2(0f))) + min(max(_e84.x, _e86.y), 0f)) - _e92);
            let _e95 = s;
            let _e98 = s;
            if ((_e95 < 0f) && (_e98 > -12f)) {
                {
                    let _e103 = q;
                    let _e107 = d;
                    norm = normalize((max(_e103, vec2(0.001f)) * sign(_e107)));
                    let _e112 = s;
                    edge = exp((_e112 * 0.34f));
                    let _e121 = norm;
                    let _e123 = edge;
                    let _e127 = res;
                    let _e131 = global.u[2];
                    offset = (((((vec2<f32>(1f, -1f) * _e121) * _e123) * 4f) * _e127) * _e131.y);
                    let _e134 = spec;
                    let _e135 = edge;
                    let _e136 = edge;
                    let _e142 = global.u[2];
                    let _e147 = norm;
                    spec = (_e134 + ((((_e135 * _e136) * 0.08f) * _e142.y) * (0.6f - (0.4f * _e147.y))));
                }
            }
        }
        continuing {
            let _e38 = i;
            i = (_e38 + 1i);
        }
    }
    let _e153 = vUV_1;
    let _e154 = offset;
    p_2 = (_e153 - _e154);
    let _e157 = p_2;
    let _e158 = readCol(_e157);
    v_2 = _e158;
    let _e160 = spec;
    if (_e160 > 0.0001f) {
        {
            let _e164 = p_2;
            let _e166 = offset;
            let _e169 = readCol((_e164 + (0.11f * _e166)));
            v_2.x = _e169.x;
            let _e172 = p_2;
            let _e174 = offset;
            let _e177 = readCol((_e172 - (0.11f * _e174)));
            v_2.z = _e177.z;
        }
    }
    let _e179 = res;
    a = (_e179 * vec2<f32>(1f, 0f));
    let _e185 = res;
    b = (_e185 * vec2<f32>(0f, 1f));
    let _e191 = p_2;
    let _e192 = a;
    let _e194 = readCol((_e191 + _e192));
    let _e195 = p_2;
    let _e196 = a;
    let _e198 = readCol((_e195 - _e196));
    let _e200 = p_2;
    let _e201 = b;
    let _e203 = readCol((_e200 + _e201));
    let _e205 = p_2;
    let _e206 = b;
    let _e208 = readCol((_e205 - _e206));
    n = (((_e194 + _e198) + _e203) + _e208);
    let _e211 = v_2;
    let _e213 = n;
    let _e218 = global.u[2];
    v_2 = mix(_e211, (0.25f * _e213), vec3((0.13f * _e218.x)));
    let _e225 = global.u[1];
    if (_e225.y > 0f) {
        {
            loop {
                let _e234 = i_1;
                if !((_e234 < 8i)) {
                    break;
                }
                {
                    let _e241 = i_1;
                    t = (f32(_e241) * 2.39996f);
                    let _e246 = t;
                    let _e248 = t;
                    let _e251 = i_1;
                    v2_ = (vec2<f32>(cos(_e246), sin(_e248)) * ((f32(_e251) * 1.58f) + 2f));
                    let _e259 = g;
                    let _e262 = p_2;
                    let _e263 = v2_;
                    let _e264 = res;
                    let _e267 = readCol((_e262 + (_e263 * _e264)));
                    g = (_e259 + max(vec3(0f), (_e267 - vec3(0.13f))));
                }
                continuing {
                    let _e238 = i_1;
                    i_1 = (_e238 + 1i);
                }
            }
            let _e273 = v_2;
            let _e276 = global.u[1];
            let _e280 = g;
            let _e284 = n;
            v_2 = (_e273 + ((_e276.y * 0.033f) * (_e280 + (0.7f * max(vec3(0f), (_e284 - vec3(0.2f)))))));
        }
    }
    let _e296 = global.u[1];
    let _e300 = vUV_1;
    let _e304 = vUV_1;
    film = (1f - ((_e296.z * 0.56f) * dot((_e300 - vec2(0.5f)), (_e304 - vec2(0.5f)))));
    let _e314 = v_2;
    let _e315 = film;
    let _e319 = global.u[1];
    let _e323 = tonemap(max(vec3(0f), ((_e314 * _e315) * _e319.x)));
    let _e324 = spec;
    let _e326 = (_e323 + vec3(_e324));
    frag = vec4<f32>(_e326.x, _e326.y, _e326.z, 1f);
    return;
}

@fragment 
fn main(@location(0) vUV: vec2<f32>) -> FragmentOutput {
    vUV_1 = vUV;
    main_1();
    let _e13 = frag;
    return FragmentOutput(_e13);
}
