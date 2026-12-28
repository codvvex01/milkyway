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

fn hash31_(p: vec3<f32>) -> f32 {
    var p_1: vec3<f32>;
    var q: vec3<f32>;

    p_1 = p;
    let _e6 = p_1;
    q = fract((_e6 * vec3<f32>(0.1031f, 0.103f, 0.0973f)));
    let _e14 = q;
    let _e15 = q;
    let _e16 = q;
    q = (_e14 + vec3(dot(_e15, (_e16.yzx + vec3(33.33f)))));
    let _e24 = q;
    let _e26 = q;
    let _e29 = q;
    return fract(((_e24.x + _e26.y) * _e29.z));
}

fn hash33_(p_2: vec3<f32>) -> vec3<f32> {
    var p_3: vec3<f32>;
    var q_1: vec3<f32>;

    p_3 = p_2;
    let _e6 = p_3;
    q_1 = fract((_e6 * vec3<f32>(0.1031f, 0.103f, 0.0973f)));
    let _e14 = q_1;
    let _e15 = q_1;
    let _e16 = q_1;
    q_1 = (_e14 + vec3(dot(_e15, (_e16.yxz + vec3(33.33f)))));
    let _e24 = q_1;
    let _e26 = q_1;
    let _e29 = q_1;
    return fract(((_e24.xxy + _e26.yxx) * _e29.zyx));
}

fn noise3_(p_4: vec3<f32>) -> f32 {
    var p_5: vec3<f32>;
    var i: vec3<f32>;
    var f: vec3<f32>;
    var w: vec3<f32>;
    var a: vec4<f32>;
    var b: vec4<f32>;
    var c: vec4<f32>;

    p_5 = p_4;
    let _e6 = p_5;
    i = floor(_e6);
    let _e9 = p_5;
    f = fract(_e9);
    let _e12 = f;
    let _e13 = f;
    let _e17 = f;
    w = ((_e12 * _e13) * (vec3(3f) - (2f * _e17)));
    let _e23 = i;
    let _e24 = hash31_(_e23);
    let _e25 = i;
    let _e34 = hash31_((_e25 + vec3<f32>(1f, 0f, 0f)));
    let _e35 = i;
    let _e44 = hash31_((_e35 + vec3<f32>(0f, 1f, 0f)));
    let _e45 = i;
    let _e54 = hash31_((_e45 + vec3<f32>(1f, 1f, 0f)));
    a = vec4<f32>(_e24, _e34, _e44, _e54);
    let _e57 = i;
    let _e66 = hash31_((_e57 + vec3<f32>(0f, 0f, 1f)));
    let _e67 = i;
    let _e76 = hash31_((_e67 + vec3<f32>(1f, 0f, 1f)));
    let _e77 = i;
    let _e86 = hash31_((_e77 + vec3<f32>(0f, 1f, 1f)));
    let _e87 = i;
    let _e92 = hash31_((_e87 + vec3(1f)));
    b = vec4<f32>(_e66, _e76, _e86, _e92);
    let _e95 = a;
    let _e96 = b;
    let _e97 = w;
    c = mix(_e95, _e96, vec4(_e97.z));
    let _e102 = c;
    let _e104 = c;
    let _e106 = w;
    let _e109 = c;
    let _e111 = c;
    let _e113 = w;
    let _e116 = w;
    return mix(mix(_e102.x, _e104.y, _e106.x), mix(_e109.z, _e111.w, _e113.x), _e116.y);
}

fn sq(a_1: f32) -> f32 {
    var a_2: f32;

    a_2 = a_1;
    let _e6 = a_2;
    let _e7 = a_2;
    return (_e6 * _e7);
}

fn sat(a_3: f32) -> f32 {
    var a_4: f32;

    a_4 = a_3;
    let _e6 = a_4;
    return clamp(_e6, 0f, 1f);
}

fn twist(p_6: vec3<f32>) -> vec3<f32> {
    var p_7: vec3<f32>;

    p_7 = p_6;
    let _e7 = p_7;
    let _e11 = p_7;
    let _e17 = p_7;
    let _e21 = p_7;
    let _e26 = p_7;
    let _e32 = p_7;
    let _e36 = p_7;
    let _e41 = p_7;
    return vec3<f32>(((0.8f * _e7.y) + (0.6f * _e11.z)), (((-0.8f * _e17.x) + (0.36f * _e21.y)) - (0.48f * _e26.z)), (((-0.6f * _e32.x) - (0.48f * _e36.y)) + (0.64f * _e41.z)));
}

fn spinZ(v: vec3<f32>, a_5: f32) -> vec3<f32> {
    var v_1: vec3<f32>;
    var a_6: f32;
    var c_1: f32;
    var s: f32;

    v_1 = v;
    a_6 = a_5;
    let _e8 = a_6;
    c_1 = cos(_e8);
    let _e11 = a_6;
    s = sin(_e11);
    let _e14 = c_1;
    let _e15 = v_1;
    let _e18 = s;
    let _e19 = v_1;
    let _e23 = s;
    let _e24 = v_1;
    let _e27 = c_1;
    let _e28 = v_1;
    let _e32 = v_1;
    return vec3<f32>(((_e14 * _e15.x) - (_e18 * _e19.y)), ((_e23 * _e24.x) + (_e27 * _e28.y)), _e32.z);
}

fn stellarAxis(v_2: vec3<f32>) -> vec3<f32> {
    var v_3: vec3<f32>;

    v_3 = v_2;
    let _e8 = global.u[10];
    if (_e8.y < 0.5f) {
        let _e12 = v_3;
        return _e12;
    }
    let _e13 = v_3;
    let _e21 = v_3;
    let _e28 = v_3;
    return vec3<f32>(dot(_e13, vec3<f32>(-0.9969829f, -0.07762201f, 0f)), dot(_e21, vec3<f32>(0.03004123f, -0.38585183f, 0.9220715f)), dot(_e28, vec3<f32>(-0.07157304f, 0.9192895f, 0.38701952f)));
}

fn granules(p_8: vec3<f32>, time: f32, px: f32) -> f32 {
    var p_9: vec3<f32>;
    var time_1: f32;
    var px_1: f32;
    var base: vec3<f32>;
    var v_4: vec3<f32>;
    var nearest: f32 = 10f;
    var second: f32 = 10f;
    var n: i32 = 0i;
    var k: vec3<f32>;
    var h: vec3<f32>;
    var q_2: vec3<f32>;
    var d: f32;
    var gap: f32;
    var walls: f32;

    p_9 = p_8;
    time_1 = time;
    px_1 = px;
    let _e10 = p_9;
    base = floor(_e10);
    let _e13 = p_9;
    v_4 = (fract(_e13) - vec3(0.5f));
    loop {
        let _e25 = n;
        if !((_e25 < 27i)) {
            break;
        }
        {
            let _e32 = n;
            let _e36 = n;
            let _e42 = n;
            k = (vec3<f32>(f32((_e32 % 3i)), f32(((_e36 / 3i) % 3i)), f32((_e42 / 9i))) - vec3(1f));
            let _e51 = base;
            let _e52 = k;
            let _e54 = hash33_((_e51 + _e52));
            h = _e54;
            let _e56 = v_4;
            let _e57 = k;
            let _e60 = h;
            let _e67 = time_1;
            let _e69 = h;
            q_2 = (((_e56 - _e57) - (0.62f * (_e60 - vec3(0.5f)))) - (0.22f * sin((vec3(_e67) + (6.28318f * _e69.yzx)))));
            let _e78 = q_2;
            let _e79 = q_2;
            d = dot(_e78, _e79);
            let _e82 = second;
            let _e83 = nearest;
            let _e84 = d;
            second = min(_e82, max(_e83, _e84));
            let _e87 = nearest;
            let _e88 = d;
            nearest = min(_e87, _e88);
        }
        continuing {
            let _e29 = n;
            n = (_e29 + 1i);
        }
    }
    let _e90 = second;
    let _e92 = nearest;
    gap = (sqrt(_e90) - sqrt(_e92));
    let _e99 = px_1;
    let _e103 = gap;
    walls = (1f - smoothstep(0f, (0.14f + (_e99 * 0.24f)), _e103));
    let _e108 = walls;
    let _e113 = nearest;
    return ((0.34f - (_e108 * 0.46f)) - (0.49f * _e113));
}

fn tangentAxis(n_1: vec3<f32>, tilt: f32) -> vec3<f32> {
    var n_2: vec3<f32>;
    var tilt_1: f32;
    var t: vec3<f32>;

    n_2 = n_1;
    tilt_1 = tilt;
    let _e8 = n_2;
    let _e11 = n_2;
    t = normalize(vec3<f32>(-(_e8.y), _e11.x, 0f));
    let _e17 = t;
    let _e18 = n_2;
    let _e19 = t;
    let _e21 = tilt_1;
    return normalize((_e17 + (cross(_e18, _e19) * _e21)));
}

fn magneticSurface(n_3: vec3<f32>, p_10: vec3<f32>, px_2: f32, mu: f32) -> vec4<f32> {
    var n_4: vec3<f32>;
    var p_11: vec3<f32>;
    var px_3: f32;
    var mu_1: f32;
    var result: vec4<f32> = vec4(0f);
    var i_1: i32 = 0i;
    var group: vec4<f32>;
    var pole: vec3<f32>;
    var delta: vec3<f32>;
    var size: f32;
    var t_1: vec3<f32>;
    var b_1: vec3<f32>;
    var uv: vec2<f32>;
    var local: f32;
    var signPole: f32;
    var r: vec2<f32>;
    var q_3: vec3<f32>;
    var lobe: f32;
    var radial: f32;
    var a_7: f32;
    var fil: f32;
    var mult: f32;
    var d_1: f32;
    var pen: f32;
    var core: f32;
    var visible: f32;
    var hot: f32;
    var fragments: f32;

    n_4 = n_3;
    p_11 = p_10;
    px_3 = px_2;
    mu_1 = mu;
    let _e17 = global.u[9];
    if (_e17.w < 0.001f) {
        let _e21 = result;
        return _e21;
    }
    loop {
        let _e24 = i_1;
        if !((_e24 < 6i)) {
            break;
        }
        {
            let _e32 = i_1;
            let _e35 = global.u[(14i + _e32)];
            group = _e35;
            let _e37 = group;
            pole = _e37.xyz;
            let _e40 = n_4;
            let _e41 = pole;
            delta = (_e40 - _e41);
            let _e44 = group;
            size = _e44.w;
            let _e47 = delta;
            let _e48 = delta;
            let _e50 = size;
            let _e53 = sq((_e50 * 4f));
            if (dot(_e47, _e48) > _e53) {
                continue;
            }
            let _e55 = pole;
            let _e56 = pole;
            let _e60 = tangentAxis(_e55, (_e56.z * 0.75f));
            t_1 = _e60;
            let _e62 = pole;
            let _e63 = t_1;
            b_1 = cross(_e62, _e63);
            let _e66 = delta;
            let _e67 = t_1;
            let _e69 = delta;
            let _e70 = b_1;
            let _e73 = size;
            uv = (vec2<f32>(dot(_e66, _e67), dot(_e69, _e70)) / vec2(_e73));
            let _e77 = uv;
            if (_e77.x < 0f) {
                local = -1f;
            } else {
                local = 1f;
            }
            let _e85 = local;
            signPole = _e85;
            let _e87 = uv;
            let _e88 = signPole;
            let _e93 = uv;
            let _e96 = i_1;
            r = (_e87 - vec2<f32>((_e88 * 0.9f), (0.17f * sin(((5f * _e93.x) + f32(_e96))))));
            let _e104 = r;
            let _e105 = i_1;
            let _e110 = global.u[12];
            q_3 = vec3<f32>(_e104.x, _e104.y, (f32(_e105) + (0.08f * sin(_e110.y))));
            let _e122 = q_3;
            let _e124 = noise3_((5f * _e122));
            let _e131 = q_3;
            let _e133 = noise3_((12f * _e131));
            lobe = ((1f + (0.27f * (_e124 - 0.5f))) + (0.22f * (_e133 - 0.5f)));
            let _e139 = r;
            let _e146 = r;
            radial = min(length((_e139 * vec2<f32>(0.9f, 1.3f))), (0.19f + length((_e146 + vec2<f32>(0.51f, -0.22f)))));
            let _e156 = r;
            let _e158 = r;
            a_7 = atan2(_e156.y, (_e158.x + 0.00001f));
            let _e165 = a_7;
            let _e168 = q_3;
            let _e171 = noise3_((_e168 * 4f));
            let _e176 = a_7;
            let _e179 = r;
            fil = (sin(((39f * _e165) + (7f * _e171))) + sin(((81f * _e176) + (2f * length(_e179)))));
            let _e190 = global.u[9];
            let _e196 = signPole;
            mult = ((0.57f + (0.43f * _e190.w)) * (0.8f + (0.22f * _e196)));
            let _e201 = radial;
            let _e202 = lobe;
            let _e205 = mult;
            let _e209 = fil;
            d_1 = (((_e201 * _e202) / max(0.3f, _e205)) + (0.03f * _e209));
            let _e216 = px_3;
            let _e217 = size;
            let _e220 = d_1;
            pen = (1f - smoothstep(0.42f, (0.52f + (_e216 / _e217)), _e220));
            let _e227 = px_3;
            let _e228 = size;
            let _e231 = d_1;
            core = (1f - smoothstep(0.18f, (0.28f + (_e227 / _e228)), _e231));
            let _e237 = size;
            let _e239 = px_3;
            visible = smoothstep(0.04f, 0.4f, ((_e237 / max(0.0001f, _e239)) * 0.13f));
            let _e246 = r;
            let _e247 = r;
            let _e255 = mu_1;
            hot = (exp((-(dot(_e246, _e247)) * 0.9f)) * (1.1f - (0.72f * _e255)));
            let _e262 = q_3;
            let _e265 = noise3_((_e262 * 6.2f));
            fragments = smoothstep(0.37f, 0.84f, _e265);
            let _e268 = result;
            let _e271 = fil;
            let _e274 = pen;
            let _e277 = core;
            let _e280 = hot;
            let _e282 = fragments;
            let _e285 = signPole;
            let _e287 = pen;
            let _e290 = core;
            let _e294 = hot;
            let _e296 = fragments;
            let _e300 = hot;
            let _e302 = visible;
            result = (_e268 + (vec4<f32>((((0.48f + (0.07f * _e271)) * _e274) + (0.56f * _e277)), (_e280 * (0.5f + _e282)), (_e285 * (((0.67f * _e287) + (0.33f * _e290)) + ((0.28f * _e294) * _e296))), _e300) * _e302));
        }
        continuing {
            let _e28 = i_1;
            i_1 = (_e28 + 1i);
        }
    }
    let _e305 = result;
    let _e309 = global.u[9];
    return (_e305 * min(1f, (_e309.w * 1.7f)));
}

fn photosphere(n_5: vec3<f32>, mu_2: f32, px_4: f32) -> vec3<f32> {
    var n_6: vec3<f32>;
    var mu_3: f32;
    var px_5: f32;
    var band: f32;
    var z2_: f32;
    var dt: f32;
    var evolution: f32;
    var seed: f32;
    var quality: f32;
    var shear: f32;
    var p_12: vec3<f32>;
    var superP: vec3<f32>;
    var superFlow: vec3<f32>;
    var network: f32;
    var broad: f32;
    var texel: f32;
    var grid: vec3<f32>;
    var fine: f32;
    var displacement0_: vec3<f32>;
    var nearN: f32;
    var mid: f32;
    var farN: f32;
    var high: f32;
    var small: f32;
    var fluctuations: f32;
    var displacement: vec3<f32>;
    var cells: f32;
    var resolve: f32;
    var mag: vec4<f32>;
    var convection: f32;
    var limb: f32;
    var spots: f32;
    var kind: f32;
    var color: vec3<f32>;
    var convective: f32;
    var knots: f32;
    var winds: f32;
    var air: vec3<f32>;
    var haze: f32;
    var bands: f32;
    var clumps: f32;
    var flux: f32;
    var chroma: vec3<f32>;
    var grade: vec3<f32>;
    var contrast: f32;
    var plage: f32;
    var hole: f32;
    var fibrils: f32;
    var floc: f32;
    var field: f32;
    var intensity: f32;

    n_6 = n_5;
    mu_3 = mu_2;
    px_5 = px_4;
    let _e12 = global.u[10];
    band = _e12.w;
    let _e15 = n_6;
    let _e17 = n_6;
    z2_ = (_e15.z * _e17.z);
    let _e23 = global.u[12];
    dt = _e23.x;
    let _e28 = global.u[12];
    evolution = _e28.y;
    let _e33 = global.u[10];
    seed = _e33.z;
    let _e38 = global.u[11];
    quality = _e38.x;
    let _e42 = z2_;
    let _e45 = z2_;
    let _e47 = z2_;
    let _e52 = evolution;
    shear = ((((0.162f * _e42) + ((0.1085f * _e45) * _e47)) * 0.2f) * sin(_e52));
    let _e56 = n_6;
    let _e59 = global.u[10];
    let _e62 = shear;
    let _e64 = spinZ(_e56, (-(_e59.x) + _e62));
    p_12 = _e64;
    let _e66 = p_12;
    let _e69 = global.u[9];
    let _e72 = seed;
    superP = ((_e66 * _e69.y) + vec3(_e72));
    let _e76 = superP;
    let _e77 = evolution;
    let _e81 = noise3_((_e76 + vec3(sin(_e77))));
    let _e82 = superP;
    let _e84 = evolution;
    let _e88 = noise3_((_e82.zxy + vec3(cos(_e84))));
    let _e89 = superP;
    let _e91 = noise3_(_e89.yzx);
    superFlow = (vec3<f32>(_e81, _e88, _e91) - vec3(0.5f));
    let _e97 = superFlow;
    let _e100 = superFlow;
    let _e105 = superFlow;
    network = ((_e97.x + (0.5f * _e100.y)) + (0.25f * _e105.z));
    let _e110 = p_12;
    let _e113 = seed;
    let _e116 = noise3_(((_e110 * 8f) + vec3(_e113)));
    broad = (_e116 - 0.5f);
    let _e120 = px_5;
    let _e123 = global.u[9];
    texel = (_e120 * _e123.x);
    let _e127 = p_12;
    let _e130 = global.u[9];
    let _e133 = seed;
    let _e136 = superFlow;
    grid = (((_e127 * _e130.x) + vec3(_e133)) + (_e136 * 1.75f));
    let _e141 = grid;
    let _e145 = dt;
    let _e150 = noise3_(((_e141 * 0.94f) + vec3((0.5f * sin(_e145)))));
    fine = (_e150 - 0.5f);
    let _e154 = superFlow;
    let _e157 = seed;
    let _e161 = dt;
    displacement0_ = (((_e154 * 1.2f) + vec3(_e157)) + vec3((0.49f * cos(_e161))));
    let _e167 = p_12;
    let _e170 = global.u[9];
    let _e175 = displacement0_;
    let _e177 = noise3_((((_e167 * _e170.x) * 0.5f) + _e175));
    nearN = (_e177 - 0.5f);
    let _e181 = p_12;
    let _e182 = twist(_e181);
    let _e185 = global.u[9];
    let _e190 = displacement0_;
    let _e192 = noise3_((((_e182 * _e185.x) * 0.17f) + _e190));
    mid = (_e192 - 0.5f);
    let _e196 = p_12;
    let _e199 = global.u[9];
    let _e204 = displacement0_;
    let _e206 = noise3_((((_e196 * _e199.x) * 0.06f) + _e204));
    farN = (_e206 - 0.5f);
    let _e210 = nearN;
    let _e211 = mid;
    let _e214 = texel;
    let _e217 = farN;
    let _e220 = texel;
    high = mix(mix(_e210, _e211, smoothstep(1.4f, 4f, _e214)), _e217, smoothstep(4f, 12f, _e220));
    let _e224 = high;
    let _e226 = fine;
    let _e229 = high;
    let _e235 = texel;
    small = mix(_e224, ((0.84f * _e226) + (0.7f * _e229)), (1f - smoothstep(0.6f, 1.4f, _e235)));
    let _e241 = small;
    let _e244 = mid;
    let _e248 = network;
    let _e252 = broad;
    fluctuations = ((((0.29f * _e241) + (0.17f * _e244)) + (0.152f * _e248)) + (0.1f * _e252));
    let _e256 = texel;
    let _e259 = quality;
    if ((_e256 < 1.6f) && (_e259 > 0.2f)) {
        {
            let _e263 = grid;
            let _e266 = noise3_((_e263 * 1.9f));
            let _e267 = grid;
            let _e271 = noise3_((_e267.yzx * 2.1f));
            let _e272 = grid;
            let _e276 = noise3_((_e272.zxy * 1.7f));
            displacement = (vec3<f32>(_e266, _e271, _e276) - vec3(0.5f));
            let _e282 = grid;
            let _e284 = displacement;
            let _e287 = dt;
            let _e289 = texel;
            let _e291 = granules((_e282 + (0.47f * _e284)), _e287, min(0.38f, _e289));
            cells = _e291;
            let _e296 = texel;
            let _e301 = quality;
            resolve = ((1f - smoothstep(0.24f, 1.6f, _e296)) * smoothstep(0.2f, 0.6f, _e301));
            let _e305 = fluctuations;
            let _e306 = resolve;
            let _e308 = cells;
            let _e311 = displacement;
            let _e316 = grid;
            let _e319 = noise3_((_e316 * 5f));
            let _e325 = grid;
            let _e328 = noise3_((_e325 * 11f));
            fluctuations = (_e305 + (_e306 * ((((0.58f * _e308) + (0.17f * _e311.x)) + (0.2f * (_e319 - 0.5f))) + (0.095f * (_e328 - 0.5f)))));
        }
    }
    let _e335 = n_6;
    let _e336 = p_12;
    let _e337 = px_5;
    let _e338 = mu_3;
    let _e339 = magneticSurface(_e335, _e336, _e337, _e338);
    mag = _e339;
    let _e341 = fluctuations;
    let _e344 = global.u[9];
    convection = (_e341 * _e344.z);
    let _e351 = global.u[13];
    let _e354 = mu_3;
    let _e360 = mu_3;
    let _e362 = sq((1f - _e360));
    limb = ((1f - (_e351.x * (1f - _e354))) - (0.07f * _e362));
    let _e366 = mag;
    let _e368 = sat(_e366.x);
    spots = _e368;
    let _e372 = global.u[11];
    kind = _e372.w;
    let _e377 = global.u[8];
    color = _e377.xyz;
    let _e380 = kind;
    let _e383 = kind;
    let _e387 = kind;
    if (((_e380 == 5f) || (_e383 == 6f)) || (_e387 == 13f)) {
        {
            let _e391 = p_12;
            let _e394 = global.u[9];
            let _e397 = seed;
            let _e400 = superFlow;
            let _e405 = dt;
            let _e410 = noise3_(((((_e391 * _e394.x) + vec3(_e397)) + (_e400 * 0.87f)) + vec3((0.3f * sin(_e405)))));
            convective = (_e410 - 0.5f);
            let _e414 = p_12;
            let _e415 = twist(_e414);
            let _e418 = global.u[9];
            let _e423 = seed;
            let _e426 = superFlow;
            let _e431 = dt;
            let _e436 = noise3_((((((_e415 * _e418.x) * 5f) + vec3(_e423)) + (_e426 * 2.7f)) + vec3((0.61f * sin(_e431)))));
            knots = (_e436 - 0.5f);
            let _e441 = convection;
            let _e444 = convective;
            let _e448 = knots;
            let _e452 = network;
            convection = ((((0.27f * _e441) + (0.48f * _e444)) + (0.3f * _e448)) + (0.24f * _e452));
            let _e455 = convection;
            let _e457 = p_12;
            let _e460 = seed;
            let _e463 = superFlow;
            let _e467 = noise3_((((_e457 * 93f) + vec3(_e460)) + (_e463 * 4f)));
            let _e472 = p_12;
            let _e475 = seed;
            let _e478 = superFlow;
            let _e482 = noise3_((((_e472 * 24f) + vec3(_e475)) + (_e478 * 3f)));
            convection = (_e455 + ((0.18f * (_e467 - 0.5f)) + (0.19f * (_e482 - 0.5f))));
        }
    }
    let _e488 = kind;
    if (_e488 == 10f) {
        {
            let _e492 = p_12;
            let _e499 = p_12;
            let _e500 = twist(_e499);
            let _e503 = seed;
            let _e506 = noise3_(((_e500 * 4f) + vec3(_e503)));
            winds = ((0.32f * sin((_e492.z * 17f))) + (1.23f * _e506));
            let _e510 = p_12;
            let _e511 = winds;
            let _e517 = global.u[12];
            let _e519 = p_12;
            let _e527 = spinZ(_e510, ((_e511 * 0.2f) + (0.18f * sin((_e517.w + (_e519.z * 31f))))));
            air = _e527;
            let _e529 = air;
            let _e535 = superFlow;
            let _e539 = noise3_(((_e529 * vec3<f32>(5f, 5f, 26f)) + (_e535 * 1.6f)));
            haze = _e539;
            let _e542 = air;
            let _e545 = winds;
            let _e548 = haze;
            bands = sin((((28f * _e542.z) + _e545) + (2f * _e548)));
            let _e553 = color;
            let _e558 = haze;
            color = mix(_e553, vec3<f32>(0.39f, 0.075f, 0.026f), vec3((_e558 * 0.65f)));
            let _e563 = convection;
            let _e565 = bands;
            let _e568 = haze;
            convection = (_e563 + ((0.33f * _e565) + (0.42f * (_e568 - 0.5f))));
        }
    }
    let _e574 = kind;
    if (_e574 == 8f) {
        {
            let _e577 = p_12;
            let _e580 = seed;
            let _e583 = superFlow;
            let _e590 = global.u[12];
            let _e596 = noise3_(((((_e577 * 12f) + vec3(_e580)) + (_e583 * 3f)) + vec3((0.54f * cos(_e590.w)))));
            clumps = _e596;
            let _e598 = convection;
            let _e600 = clumps;
            let _e605 = broad;
            convection = (_e598 + ((0.47f * (_e600 - 0.5f)) + (0.2f * _e605)));
        }
    }
    let _e611 = convection;
    let _e614 = mag;
    let _e621 = spots;
    flux = (max(0.01f, ((1f + _e611) + (0.34f * _e614.y))) * max(0.12f, (1f - (_e621 * 0.86f))));
    let _e637 = convection;
    let _e638 = spots;
    chroma = max(vec3(0.05f), (vec3(1f) + (vec3<f32>(-0.14f, 0f, 0.32f) * (_e637 - (_e638 * 0.7f)))));
    let _e646 = color;
    let _e647 = chroma;
    let _e654 = mu_3;
    color = (_e646 * (_e647 * mix(vec3<f32>(1f, 0.79f, 0.58f), vec3(1f), vec3(_e654))));
    let _e659 = band;
    if (_e659 < 0.5f) {
        {
            let _e670 = global.u[11];
            let _e675 = global.u[13];
            grade = mix(vec3(1f), vec3<f32>(1.14f, 0.696f, 0.315f), vec3((_e670.z * clamp(((7900f - _e675.z) / 2200f), 0f, 1f))));
            let _e691 = global.u[11];
            contrast = mix(0.63f, 1.35f, _e691.z);
            let _e695 = color;
            let _e696 = grade;
            let _e698 = limb;
            let _e700 = flux;
            let _e702 = contrast;
            let _e710 = global.u[8];
            return ((((_e695 * _e696) * _e698) * pow(_e700, (1f + (_e702 * 0.49f)))) * _e710.w);
        }
    }
    let _e714 = mag;
    let _e716 = network;
    plage = max(0f, (_e714.w + (_e716 * 0.28f)));
    let _e724 = broad;
    let _e728 = n_6;
    hole = (smoothstep(0.095f, 0.33f, _e724) * (0.5f + (0.5f * abs(_e728.z))));
    let _e735 = superP;
    let _e738 = superFlow;
    let _e742 = noise3_(((_e735 * 3f) + (_e738 * 6f)));
    fibrils = _e742;
    let _e745 = network;
    let _e746 = fibrils;
    floc = max(0f, (_e745 + (_e746 * 0.45f)));
    let _e752 = band;
    if (_e752 < 1.5f) {
        let _e759 = flux;
        let _e764 = limb;
        return ((vec3<f32>(1f, 0.42f, 0.155f) * mix(_e759, 1f, 0.32f)) * mix(_e764, 1f, 0.32f));
    }
    let _e769 = band;
    if (_e769 < 2.5f) {
        let _e780 = convection;
        let _e785 = plage;
        let _e789 = floc;
        let _e795 = flux;
        return ((vec3<f32>(1f, 0.225f, 0.046f) * (((0.22f + (0.39f * max(-0.31f, _e780))) + (0.85f * _e785)) + (0.24f * _e789))) * (0.56f + (0.55f * _e795)));
    }
    let _e799 = band;
    if (_e799 < 3.5f) {
        let _e808 = floc;
        let _e812 = plage;
        let _e816 = fibrils;
        let _e820 = high;
        let _e826 = hole;
        let _e833 = mu_3;
        let _e835 = sq((1f - _e833));
        return (((vec3<f32>(1f, 0.4f, 0.035f) * ((((0.053f + (0.31f * _e808)) + (0.92f * _e812)) + (0.09f * _e816)) + (0.22f * _e820))) * (1f - (0.83f * _e826))) * (0.9f + (0.42f * _e835)));
    }
    let _e839 = band;
    if (_e839 < 4.5f) {
        let _e848 = floc;
        let _e852 = mag;
        let _e855 = mag;
        let _e862 = hole;
        return ((vec3<f32>(0.26f, 0.65f, 1f) * ((0.018f + (0.12f * _e848)) + ((0.55f * _e852.w) * _e855.w))) * (1f - (0.94f * _e862)));
    }
    let _e866 = band;
    if (_e866 < 5.5f) {
        let _e875 = network;
        let _e879 = plage;
        let _e884 = mu_3;
        return (vec3<f32>(0.94f, 0.24f, 0.055f) * (((0.45f + (0.42f * _e875)) + (0.65f * _e879)) + (0.33f * (1f - _e884))));
    }
    let _e889 = mag;
    let _e891 = high;
    let _e892 = network;
    let _e897 = n_6;
    let _e902 = mu_3;
    field = (((_e889.z + ((_e891 + _e892) * 0.092f)) + (_e897.z * 0.025f)) * _e902);
    let _e907 = field;
    let _e913 = sat((0.5f + (0.49f * tanh((_e907 * 7f)))));
    intensity = _e913;
    let _e915 = intensity;
    let _e916 = intensity;
    return vec3((_e915 * _e916));
}

fn magneticArches(ro: vec3<f32>, rd: vec3<f32>, limit: f32, px_6: f32) -> f32 {
    var ro_1: vec3<f32>;
    var rd_1: vec3<f32>;
    var limit_1: f32;
    var px_7: f32;
    var emission: f32 = 0f;
    var quality_1: f32;
    var i_2: i32 = 0i;
    var group_1: vec4<f32>;
    var pole_1: vec3<f32>;
    var size_1: f32;
    var midpoint: vec3<f32>;
    var delta_1: vec3<f32>;
    var dist: f32;
    var t_2: vec3<f32>;
    var b_2: vec3<f32>;
    var denom: f32;
    var path: f32;
    var q_4: vec3<f32>;
    var xz: vec2<f32>;
    var lengthening: f32;
    var r_1: f32;
    var angle: f32;
    var w_1: f32;
    var kink: f32;
    var density: f32;
    var fill: f32;

    ro_1 = ro;
    rd_1 = rd;
    limit_1 = limit;
    px_7 = px_6;
    let _e16 = global.u[11];
    quality_1 = _e16.y;
    let _e19 = quality_1;
    let _e24 = global.u[9];
    if ((_e19 < 0.02f) || (_e24.w < 0.01f)) {
        return 0f;
    }
    loop {
        let _e32 = i_2;
        if !((_e32 < 6i)) {
            break;
        }
        {
            let _e40 = i_2;
            let _e43 = global.u[(14i + _e40)];
            group_1 = _e43;
            let _e45 = group_1;
            pole_1 = _e45.xyz;
            let _e48 = group_1;
            size_1 = _e48.w;
            let _e51 = pole_1;
            let _e53 = size_1;
            midpoint = (_e51 * (1f + (_e53 * 0.55f)));
            let _e59 = midpoint;
            let _e60 = ro_1;
            delta_1 = (_e59 - _e60);
            let _e63 = rd_1;
            let _e64 = delta_1;
            dist = dot(_e63, _e64);
            let _e67 = dist;
            let _e70 = dist;
            let _e71 = limit_1;
            let _e72 = size_1;
            let _e78 = delta_1;
            let _e79 = rd_1;
            let _e80 = dist;
            let _e84 = size_1;
            if (((_e67 < 0f) || (_e70 > (_e71 + (_e72 * 2f)))) || (length((_e78 - (_e79 * _e80))) > (_e84 * 2.2f))) {
                continue;
            }
            let _e89 = pole_1;
            let _e90 = pole_1;
            let _e94 = tangentAxis(_e89, (_e90.z * 0.75f));
            t_2 = _e94;
            let _e96 = pole_1;
            let _e97 = t_2;
            b_2 = cross(_e96, _e97);
            let _e100 = rd_1;
            let _e101 = b_2;
            denom = dot(_e100, _e101);
            let _e104 = pole_1;
            let _e105 = ro_1;
            let _e107 = b_2;
            let _e109 = denom;
            let _e113 = denom;
            path = ((dot((_e104 - _e105), _e107) * sign(_e109)) / max(0.001f, abs(_e113)));
            let _e118 = path;
            let _e121 = path;
            let _e122 = limit_1;
            if ((_e118 < 0f) || (_e121 > _e122)) {
                continue;
            }
            let _e125 = ro_1;
            let _e126 = path;
            let _e127 = rd_1;
            let _e130 = pole_1;
            q_4 = ((_e125 + (_e126 * _e127)) - _e130);
            let _e133 = q_4;
            let _e134 = t_2;
            let _e136 = q_4;
            let _e137 = pole_1;
            let _e140 = size_1;
            xz = (vec2<f32>(dot(_e133, _e134), dot(_e136, _e137)) / vec2(_e140));
            let _e144 = xz;
            if (_e144.y < -0.05f) {
                continue;
            }
            let _e153 = global.u[12];
            let _e155 = i_2;
            lengthening = (1.1f + (0.23f * sin((_e153.y + f32(_e155)))));
            let _e162 = xz;
            let _e165 = lengthening;
            r_1 = length((_e162 * vec2<f32>(1f, (1f / _e165))));
            let _e171 = xz;
            let _e173 = xz;
            angle = atan2(_e171.y, (_e173.x + 0.00001f));
            let _e179 = px_7;
            let _e180 = size_1;
            w_1 = clamp((_e179 / _e180), 0.015f, 0.22f);
            let _e186 = xz;
            let _e188 = (_e186 * 8f);
            let _e191 = global.u[10];
            let _e196 = noise3_(vec3<f32>(_e188.x, _e188.y, _e191.z));
            kink = ((_e196 - 0.5f) * 0.064f);
            let _e202 = r_1;
            let _e205 = kink;
            let _e208 = w_1;
            let _e211 = sq((((_e202 - 0.91f) + _e205) / (0.045f + _e208)));
            density = exp(-(_e211));
            let _e215 = density;
            let _e217 = r_1;
            let _e221 = kink;
            let _e225 = w_1;
            let _e228 = sq((((_e217 - 1.19f) - (0.5f * _e221)) / (0.026f + _e225)));
            density = (_e215 + (0.42f * exp(-(_e228))));
            let _e233 = density;
            let _e235 = r_1;
            let _e238 = kink;
            let _e241 = w_1;
            let _e244 = sq((((_e235 - 0.72f) + _e238) / (0.032f + _e241)));
            density = (_e233 + (0.36f * exp(-(_e244))));
            let _e251 = xz;
            let _e253 = (_e251 * 3f);
            let _e254 = i_2;
            let _e262 = global.u[12];
            let _e268 = noise3_((vec3<f32>(_e253.x, _e253.y, f32(_e254)) + vec3((0.48f * sin(_e262.w)))));
            let _e273 = angle;
            let _e277 = global.u[12];
            fill = ((0.52f + (0.44f * _e268)) + (0.18f * sin(((16f * _e273) + _e277.w))));
            let _e284 = emission;
            let _e285 = density;
            let _e286 = fill;
            let _e290 = w_1;
            let _e296 = denom;
            emission = (_e284 + (((_e285 * _e286) * min(1f, (0.09f / _e290))) * smoothstep(0f, 0.16f, abs(_e296))));
        }
        continuing {
            let _e36 = i_2;
            i_2 = (_e36 + 1i);
        }
    }
    let _e301 = emission;
    let _e304 = global.u[9];
    return (_e301 * _e304.w);
}

fn compactObject(ro_2: vec3<f32>, rd_2: vec3<f32>, nearest_1: vec3<f32>, impact: f32, disk: f32, mu_4: f32) -> vec4<f32> {
    var ro_3: vec3<f32>;
    var rd_3: vec3<f32>;
    var nearest_2: vec3<f32>;
    var impact_1: f32;
    var disk_1: f32;
    var mu_5: f32;
    var band_1: f32;
    var rotation: f32;
    var tilt_2: f32;
    var axis: vec3<f32>;
    var uStar: f32;
    var b_3: f32;
    var n_7: vec3<f32>;
    var latitude: f32;
    var mottling: f32;
    var cap: f32;
    var redshift: f32;
    var bodyColor: vec3<f32>;
    var finalLight: vec3<f32>;
    var c_2: f32;
    var along: f32;
    var r_2: f32;
    var beam: f32;
    var pulse: f32;
    var local_1: vec3<f32>;
    var rayColor: vec3<f32>;
    var equator: f32;
    var synchrotron: f32;

    ro_3 = ro_2;
    rd_3 = rd_2;
    nearest_2 = nearest_1;
    impact_1 = impact;
    disk_1 = disk;
    mu_5 = mu_4;
    let _e18 = global.u[10];
    band_1 = _e18.w;
    let _e23 = global.u[10];
    rotation = _e23.x;
    let _e30 = global.u[10];
    tilt_2 = (0.44f + (0.24f * sin(_e30.z)));
    let _e36 = tilt_2;
    let _e39 = tilt_2;
    let _e42 = rotation;
    let _e43 = spinZ(vec3<f32>(cos(_e36), 0f, sin(_e39)), _e42);
    axis = _e43;
    let _e47 = global.u[13];
    uStar = _e47.w;
    let _e50 = mu_5;
    let _e51 = uStar;
    let _e54 = uStar;
    let _e61 = sat(((((_e50 - _e51) / (1f - _e54)) * 0.5f) + 0.5f));
    b_3 = ((_e61 * 2f) - 1f);
    let _e67 = nearest_2;
    let _e68 = impact_1;
    let _e75 = b_3;
    let _e76 = b_3;
    let _e82 = rd_3;
    let _e83 = b_3;
    n_7 = (((_e67 / vec3(max(_e68, 0.000001f))) * sqrt(max(0f, (1f - (_e75 * _e76))))) - (_e82 * _e83));
    let _e87 = n_7;
    let _e88 = axis;
    latitude = dot(_e87, _e88);
    let _e91 = n_7;
    let _e92 = rotation;
    let _e94 = spinZ(_e91, -(_e92));
    let _e97 = noise3_((_e94 * 39f));
    mottling = (_e97 - 0.5f);
    let _e101 = latitude;
    cap = exp(((abs(_e101) - 1f) * 39f));
    let _e110 = uStar;
    redshift = sqrt((1f - _e110));
    let _e116 = global.u[8];
    let _e121 = global.u[13];
    let _e124 = mu_5;
    bodyColor = (_e116.xyz * (1f - (_e121.x * (1f - _e124))));
    let _e130 = band_1;
    if (_e130 == 6f) {
        let _e135 = latitude;
        let _e139 = disk_1;
        let _e140 = (vec3((0.43f + (0.42f * _e135))) * _e139);
        let _e141 = disk_1;
        return vec4<f32>(_e140.x, _e140.y, _e140.z, _e141);
    }
    let _e146 = band_1;
    if (_e146 == 4f) {
        let _e149 = bodyColor;
        bodyColor = (_e149 * vec3<f32>(0.24f, 0.56f, 1f));
    }
    let _e155 = band_1;
    if (_e155 == 5f) {
        let _e158 = bodyColor;
        bodyColor = (_e158 * vec3<f32>(0.4f, 0.1f, 0.04f));
    }
    let _e164 = bodyColor;
    let _e167 = latitude;
    let _e169 = latitude;
    let _e173 = mottling;
    let _e177 = cap;
    let _e184 = disk_1;
    let _e186 = redshift;
    finalLight = ((((_e164 * ((0.35f + ((0.39f * _e167) * _e169)) + (0.07f * _e173))) + (_e177 * vec3<f32>(0.9f, 1.34f, 1.85f))) * _e184) * _e186);
    let _e191 = global.u[11];
    let _e195 = band_1;
    if ((_e191.w == 12f) && (_e195 > 2.5f)) {
        {
            let _e199 = axis;
            let _e200 = rd_3;
            c_2 = dot(_e199, _e200);
            let _e203 = axis;
            let _e204 = nearest_2;
            let _e208 = c_2;
            let _e209 = c_2;
            along = (dot(_e203, _e204) / max(0.0001f, (1f - (_e208 * _e209))));
            let _e215 = nearest_2;
            let _e216 = rd_3;
            let _e217 = along;
            let _e218 = c_2;
            let _e222 = axis;
            let _e223 = along;
            r_2 = length(((_e215 + (_e216 * (_e217 * _e218))) - (_e222 * _e223)));
            let _e228 = r_2;
            let _e231 = along;
            let _e236 = sq((_e228 / (0.045f + (0.15f * abs(_e231)))));
            let _e242 = along;
            beam = (exp(-(_e236)) * (1f - smoothstep(1.05f, 2f, abs(_e242))));
            let _e249 = c_2;
            pulse = exp((62f * (abs(_e249) - 1f)));
            let _e256 = band_1;
            if (_e256 == 5f) {
                local_1 = vec3<f32>(1f, 0.34f, 0.08f);
            } else {
                local_1 = vec3<f32>(0.35f, 0.68f, 1f);
            }
            let _e268 = local_1;
            rayColor = _e268;
            let _e270 = nearest_2;
            let _e271 = axis;
            equator = dot(_e270, _e271);
            let _e274 = equator;
            let _e277 = sq((_e274 / 0.19f));
            let _e279 = impact_1;
            let _e284 = sq(((_e279 - 1.21f) / 0.25f));
            synchrotron = exp((-(_e277) - _e284));
            let _e288 = finalLight;
            let _e289 = rayColor;
            let _e291 = beam;
            let _e294 = synchrotron;
            let _e298 = disk_1;
            let _e301 = pulse;
            let _e302 = disk_1;
            finalLight = (_e288 + (_e289 * ((((0.86f * _e291) + (0.29f * _e294)) * (1f - _e298)) + ((_e301 * _e302) * 0.71f))));
        }
    }
    let _e309 = finalLight;
    let _e310 = disk_1;
    return vec4<f32>(_e309.x, _e309.y, _e309.z, _e310);
}

fn renderBody(worldOrigin: vec3<f32>, worldDirection: vec3<f32>) -> vec4<f32> {
    var worldOrigin_1: vec3<f32>;
    var worldDirection_1: vec3<f32>;
    var ro_4: vec3<f32>;
    var rd_4: vec3<f32>;
    var mid_1: f32;
    var nearest_3: vec3<f32>;
    var impact_2: f32;
    var px_8: f32;
    var mu_6: f32;
    var hit: f32;
    var disk_2: f32;
    var result_1: vec3<f32> = vec3(0f);
    var n_8: vec3<f32>;
    var band_2: f32;
    var grade_1: f32;
    var corona: f32;
    var hot_1: bool;
    var local_2: vec3<f32>;
    var local_3: vec3<f32>;
    var filamentColor: vec3<f32>;
    var local_4: f32;
    var loops: f32;
    var local_5: f32;
    var n_9: vec3<f32>;
    var h_1: f32;
    var seed_1: f32;
    var wind: f32;
    var envelope: f32;
    var broad_1: f32;
    var hole_1: f32;
    var fine_1: f32;
    var striae: f32;
    var plumes: f32;
    var flow: f32;
    var shell: f32;
    var cme: f32;
    var diffuse: f32;
    var transition: f32;
    var chromo: f32;
    var local_6: vec3<f32>;
    var coronalColor: vec3<f32>;
    var shellFlow: f32;
    var local_7: f32;
    var visibility: f32;
    var local_8: f32;

    worldOrigin_1 = worldOrigin;
    worldDirection_1 = worldDirection;
    let _e8 = worldOrigin_1;
    let _e9 = stellarAxis(_e8);
    ro_4 = _e9;
    let _e11 = worldDirection_1;
    let _e12 = stellarAxis(_e11);
    rd_4 = _e12;
    let _e14 = ro_4;
    let _e15 = rd_4;
    mid_1 = -(dot(_e14, _e15));
    let _e19 = ro_4;
    let _e20 = rd_4;
    let _e21 = mid_1;
    nearest_3 = (_e19 + (_e20 * _e21));
    let _e25 = nearest_3;
    impact_2 = length(_e25);
    let _e28 = mid_1;
    let _e31 = impact_2;
    if ((_e28 <= 0f) || (_e31 > 2.05f)) {
        return vec4(0f);
    }
    let _e38 = mid_1;
    let _e41 = global.u[0];
    px_8 = max(0.000001f, (_e38 / _e41.z));
    let _e48 = impact_2;
    let _e49 = impact_2;
    mu_6 = sqrt(max(0f, (1f - (_e48 * _e49))));
    let _e55 = mid_1;
    let _e56 = mu_6;
    hit = (_e55 - _e56);
    let _e61 = px_8;
    let _e66 = px_8;
    let _e70 = impact_2;
    disk_2 = (1f - smoothstep((1f - (_e61 * 0.56f)), (1f + (_e66 * 0.56f)), _e70));
    let _e76 = global.u[11];
    let _e82 = global.u[11];
    if ((_e76.w == 11f) || (_e82.w == 12f)) {
        let _e87 = ro_4;
        let _e88 = rd_4;
        let _e89 = nearest_3;
        let _e90 = impact_2;
        let _e91 = disk_2;
        let _e92 = mu_6;
        let _e93 = compactObject(_e87, _e88, _e89, _e90, _e91, _e92);
        return _e93;
    }
    let _e97 = disk_2;
    if (_e97 > 0f) {
        {
            let _e100 = nearest_3;
            let _e101 = rd_4;
            let _e102 = mu_6;
            n_8 = normalize((_e100 - (_e101 * _e102)));
            let _e107 = n_8;
            let _e108 = mu_6;
            let _e110 = hit;
            let _e113 = global.u[0];
            let _e118 = mu_6;
            let _e122 = photosphere(_e107, _e108, (max(0.000001f, (_e110 / _e113.z)) / sqrt(max(0.09f, _e118))));
            let _e123 = disk_2;
            result_1 = (_e122 * _e123);
        }
    }
    let _e127 = global.u[10];
    band_2 = _e127.w;
    let _e130 = band_2;
    if (_e130 > 5.5f) {
        let _e133 = result_1;
        let _e134 = disk_2;
        return vec4<f32>(_e133.x, _e133.y, _e133.z, _e134);
    }
    let _e141 = global.u[11];
    grade_1 = _e141.z;
    let _e146 = global.u[11];
    corona = _e146.y;
    let _e149 = band_2;
    hot_1 = (_e149 > 1.5f);
    let _e153 = hot_1;
    if _e153 {
        let _e154 = band_2;
        let _e157 = band_2;
        if ((_e154 > 3.5f) && (_e157 < 4.5f)) {
            local_2 = vec3<f32>(0.35f, 0.68f, 1f);
        } else {
            local_2 = vec3<f32>(1f, 0.29f, 0.047f);
        }
        let _e170 = local_2;
        local_3 = _e170;
    } else {
        local_3 = vec3<f32>(1f, 0.13f, 0.038f);
    }
    let _e176 = local_3;
    filamentColor = _e176;
    let _e180 = global.u[13];
    let _e184 = hot_1;
    if ((_e180.z > 8500f) && !(_e184)) {
        let _e187 = filamentColor;
        let _e190 = global.u[8];
        filamentColor = mix(_e187, _e190.xyz, vec3(0.85f));
    }
    let _e195 = hot_1;
    let _e196 = disk_2;
    if (_e195 || (_e196 < 1f)) {
        {
            let _e200 = ro_4;
            let _e201 = rd_4;
            let _e202 = impact_2;
            if (_e202 < 1f) {
                let _e205 = hit;
                local_4 = _e205;
            } else {
                local_4 = 1000000f;
            }
            let _e208 = local_4;
            let _e209 = px_8;
            let _e210 = magneticArches(_e200, _e201, _e208, _e209);
            loops = _e210;
            let _e212 = result_1;
            let _e213 = filamentColor;
            let _e214 = loops;
            let _e216 = hot_1;
            if _e216 {
                local_5 = 2.1f;
            } else {
                let _e220 = grade_1;
                local_5 = (0.0002f + (0.48f * _e220));
            }
            let _e224 = local_5;
            result_1 = (_e212 + ((_e213 * _e214) * _e224));
        }
    }
    let _e227 = disk_2;
    let _e230 = corona;
    if ((_e227 < 1f) && (_e230 > 0f)) {
        {
            let _e234 = nearest_3;
            let _e236 = impact_2;
            let _e242 = global.u[10];
            let _e245 = spinZ((_e234 / vec3(max(0.0001f, _e236))), -(_e242.x));
            n_9 = _e245;
            let _e248 = impact_2;
            h_1 = max(0f, (_e248 - 1f));
            let _e255 = global.u[10];
            seed_1 = _e255.z;
            let _e260 = global.u[13];
            wind = _e260.y;
            let _e263 = h_1;
            let _e267 = n_9;
            let _e273 = wind;
            let _e280 = h_1;
            envelope = (exp(((-(_e263) * (6f + (2f * abs(_e267.z)))) / sqrt(_e273))) * (1f - smoothstep(0.64f, 1.04f, _e280)));
            let _e285 = n_9;
            let _e288 = seed_1;
            let _e291 = noise3_(((_e285 * 8f) + vec3(_e288)));
            broad_1 = _e291;
            let _e295 = broad_1;
            hole_1 = smoothstep(0.55f, 0.88f, _e295);
            let _e298 = n_9;
            let _e301 = seed_1;
            let _e304 = h_1;
            let _e309 = noise3_((((_e298 * 99f) + vec3(_e301)) + vec3((_e304 * 3f))));
            fine_1 = _e309;
            let _e315 = n_9;
            let _e318 = seed_1;
            let _e321 = noise3_(((_e315 * 29f) + vec3(_e318)));
            let _e324 = fine_1;
            striae = ((0.17f + (0.5f * _e321)) + (_e324 * 0.32f));
            let _e329 = corona;
            if (_e329 > 0.55f) {
                let _e332 = striae;
                let _e334 = n_9;
                let _e337 = seed_1;
                let _e340 = noise3_(((_e334 * 280f) + vec3(_e337)));
                striae = (_e332 + (0.24f * (_e340 - 0.5f)));
            }
            let _e347 = striae;
            let _e349 = striae;
            let _e354 = broad_1;
            let _e360 = hole_1;
            plumes = (((0.16f + ((1.6f * _e347) * _e349)) * (0.25f + (0.96f * _e354))) * (1f - (0.82f * _e360)));
            let _e368 = h_1;
            let _e373 = global.u[12];
            let _e378 = broad_1;
            flow = (1f + (0.19f * sin((((46f * _e368) - (3f * _e373.w)) + (8f * _e378)))));
            let _e389 = global.u[12];
            shell = (0.01f + (0.82f * fract((_e389.z / 6.283185f))));
            let _e397 = h_1;
            let _e398 = shell;
            let _e402 = sq(((_e397 - _e398) / 0.044f));
            let _e404 = nearest_3;
            let _e408 = global.u[14];
            let _e414 = sq((length((normalize(_e404) - _e408.xyz)) / 0.24f));
            let _e420 = shell;
            cme = (exp((-(_e402) - _e414)) * (1f - smoothstep(0.25f, 0.79f, _e420)));
            let _e425 = envelope;
            let _e426 = plumes;
            let _e427 = flow;
            let _e430 = cme;
            let _e434 = wind;
            diffuse = ((_e425 * ((_e426 * _e427) + (1.85f * _e430))) * _e434);
            let _e437 = h_1;
            let _e442 = striae;
            let _e443 = sq(_e442);
            let _e447 = global.u[9];
            transition = ((exp((-(_e437) / 0.018f)) * _e443) * _e447.w);
            let _e451 = h_1;
            let _e454 = px_8;
            let _e461 = fine_1;
            let _e466 = px_8;
            chromo = ((exp((-(_e451) / max(0.0036f, (_e454 * 0.4f)))) * (0.43f + _e461)) * min(1f, (0.006f / _e466)));
            let _e471 = hot_1;
            if _e471 {
                let _e472 = filamentColor;
                local_6 = _e472;
            } else {
                let _e475 = global.u[8];
                let _e481 = grade_1;
                local_6 = mix(_e475.xyz, vec3<f32>(1f, 0.56f, 0.29f), vec3((_e481 * 0.68f)));
            }
            let _e487 = local_6;
            coronalColor = _e487;
            let _e491 = global.u[11];
            let _e497 = global.u[11];
            let _e504 = global.u[11];
            if (((_e491.w == 8f) || (_e497.w == 7f)) || (_e504.w == 4f)) {
                {
                    let _e509 = n_9;
                    let _e512 = seed_1;
                    let _e515 = striae;
                    let _e521 = h_1;
                    let _e527 = global.u[12];
                    let _e532 = noise3_((((((_e509 * 8f) + vec3(_e512)) + vec3((_e515 * 1.5f))) + vec3((3f * _e521))) - vec3(sin(_e527.w))));
                    shellFlow = _e532;
                    let _e534 = coronalColor;
                    coronalColor = mix(_e534, vec3<f32>(0.55f, 0.74f, 1f), vec3(0.66f));
                    let _e542 = diffuse;
                    let _e545 = shellFlow;
                    diffuse = (_e542 * (0.45f + (0.84f * _e545)));
                }
            }
            let _e549 = hot_1;
            if _e549 {
                local_7 = 0.38f;
            } else {
                let _e553 = grade_1;
                local_7 = (0.000002f + (0.055f * _e553));
            }
            let _e557 = local_7;
            visibility = _e557;
            let _e561 = global.u[11];
            if (_e561.w == 8f) {
                let _e565 = visibility;
                visibility = (_e565 + 0.14f);
            }
            let _e568 = result_1;
            let _e569 = coronalColor;
            let _e570 = diffuse;
            let _e572 = visibility;
            let _e574 = filamentColor;
            let _e576 = transition;
            let _e579 = chromo;
            let _e583 = hot_1;
            if _e583 {
                local_8 = 1f;
            } else {
                let _e587 = grade_1;
                local_8 = (0.001f + (0.86f * _e587));
            }
            let _e591 = local_8;
            let _e595 = disk_2;
            result_1 = (_e568 + ((((_e569 * _e570) * _e572) + ((_e574 * ((0.21f * _e576) + (0.44f * _e579))) * _e591)) * (1f - _e595)));
        }
    }
    let _e599 = result_1;
    let _e602 = max(_e599, vec3(0f));
    let _e603 = disk_2;
    return vec4<f32>(_e602.x, _e602.y, _e602.z, _e603);
}

fn main_1() {
    var q_5: vec2<f32>;
    var rd_5: vec3<f32>;

    let _e4 = vUV_1;
    let _e10 = global.u[0];
    q_5 = ((_e4 - vec2(0.5f)) * _e10.xy);
    let _e16 = global.u[1];
    let _e18 = q_5;
    let _e23 = global.u[2];
    let _e25 = q_5;
    let _e31 = global.u[3];
    let _e35 = global.u[0];
    rd_5 = normalize((((_e16.xyz * _e18.x) + (_e23.xyz * _e25.y)) + (_e31.xyz * _e35.z)));
    let _e43 = global.u[4];
    let _e45 = rd_5;
    let _e46 = renderBody(_e43.xyz, _e45);
    let _e49 = global.u[4];
    frag = (_e46 * _e49.w);
    return;
}

@fragment 
fn main(@location(0) vUV: vec2<f32>) -> FragmentOutput {
    vUV_1 = vUV;
    main_1();
    let _e9 = frag;
    return FragmentOutput(_e9);
}
