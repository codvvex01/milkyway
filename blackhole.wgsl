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

fn geodesicForce(ir: f32) -> f32 {
    var ir_1: f32;

    ir_1 = ir;
    let _e6 = ir_1;
    let _e8 = ir_1;
    return (_e6 * ((1.5f * _e8) - 1f));
}

fn orbitRK4_(x: f32, v_2: f32, h: f32) -> vec2<f32> {
    var x_1: f32;
    var v_3: f32;
    var h_1: f32;
    var a_7: f32;
    var vb: f32;
    var b_1: f32;
    var vc: f32;
    var c_2: f32;
    var vd: f32;
    var d: f32;

    x_1 = x;
    v_3 = v_2;
    h_1 = h;
    let _e10 = x_1;
    let _e11 = geodesicForce(_e10);
    a_7 = _e11;
    let _e13 = v_3;
    let _e15 = h_1;
    let _e17 = a_7;
    vb = (_e13 + ((0.5f * _e15) * _e17));
    let _e21 = x_1;
    let _e23 = h_1;
    let _e25 = v_3;
    let _e28 = geodesicForce((_e21 + ((0.5f * _e23) * _e25)));
    b_1 = _e28;
    let _e30 = v_3;
    let _e32 = h_1;
    let _e34 = b_1;
    vc = (_e30 + ((0.5f * _e32) * _e34));
    let _e38 = x_1;
    let _e40 = h_1;
    let _e42 = vb;
    let _e45 = geodesicForce((_e38 + ((0.5f * _e40) * _e42)));
    c_2 = _e45;
    let _e47 = v_3;
    let _e48 = h_1;
    let _e49 = c_2;
    vd = (_e47 + (_e48 * _e49));
    let _e53 = x_1;
    let _e54 = h_1;
    let _e55 = vc;
    let _e58 = geodesicForce((_e53 + (_e54 * _e55)));
    d = _e58;
    let _e60 = x_1;
    let _e61 = v_3;
    let _e63 = h_1;
    let _e66 = v_3;
    let _e68 = vb;
    let _e69 = vc;
    let _e73 = vd;
    let _e75 = a_7;
    let _e77 = b_1;
    let _e78 = c_2;
    let _e82 = d;
    return (vec2<f32>(_e60, _e61) + ((_e63 / 6f) * vec2<f32>(((_e66 + (2f * (_e68 + _e69))) + _e73), ((_e75 + (2f * (_e77 + _e78))) + _e82))));
}

fn localSky(direction: vec3<f32>, scale: f32, spread: f32) -> vec3<f32> {
    var direction_1: vec3<f32>;
    var scale_1: f32;
    var spread_1: f32;
    var p_8: vec3<f32>;
    var id: vec3<f32>;
    var seed: vec3<f32>;
    var q_2: vec3<f32>;
    var width: f32;
    var f_1: f32;
    var power: f32;

    direction_1 = direction;
    scale_1 = scale;
    spread_1 = spread;
    let _e10 = direction_1;
    let _e11 = scale_1;
    p_8 = (_e10 * _e11);
    let _e14 = p_8;
    id = floor(_e14);
    let _e17 = id;
    let _e18 = hash33_(_e17);
    seed = _e18;
    let _e20 = seed;
    if (_e20.z < 0.856f) {
        return vec3(0f);
    }
    let _e26 = p_8;
    let _e30 = seed;
    q_2 = (fract(_e26) - (vec3(0.22f) + (0.56f * _e30)));
    let _e38 = spread_1;
    width = min(0.26f, (0.066f + (_e38 * 0.21f)));
    let _e44 = q_2;
    let _e45 = q_2;
    let _e48 = width;
    let _e49 = width;
    f_1 = exp((-(dot(_e44, _e45)) / (_e48 * _e49)));
    let _e56 = seed;
    power = (0.024f + (0.82f * pow(_e56.x, 11f)));
    let _e63 = f_1;
    let _e64 = power;
    let _e74 = seed;
    return ((_e63 * _e64) * mix(vec3<f32>(1f, 0.66f, 0.35f), vec3<f32>(0.52f, 0.76f, 1f), vec3(_e74.y)));
}

fn distantLight(d_1: vec3<f32>, spread_2: f32) -> vec3<f32> {
    var d_2: vec3<f32>;
    var spread_3: f32;
    var dust: f32;
    var fine: f32;
    var lane: f32;
    var diffuse: vec3<f32>;
    var stars: vec3<f32>;

    d_2 = d_1;
    spread_3 = spread_2;
    let _e8 = d_2;
    let _e11 = noise3_((_e8 * 7f));
    dust = (_e11 - 0.5f);
    let _e15 = d_2;
    let _e18 = dust;
    let _e21 = noise3_(((_e15 * 49f) + vec3(_e18)));
    fine = _e21;
    let _e23 = d_2;
    let _e26 = dust;
    let _e31 = sq(((_e23.z + (0.19f * _e26)) / 0.23f));
    lane = exp(-(_e31));
    let _e41 = lane;
    let _e47 = fine;
    let _e50 = dust;
    diffuse = ((vec3<f32>(0.92f, 0.74f, 0.57f) * (0.0011f + (0.021f * _e41))) * ((0.25f + (0.68f * _e47)) + (_e50 * 0.54f)));
    let _e56 = d_2;
    let _e58 = spread_3;
    let _e59 = localSky(_e56, 87f, _e58);
    let _e61 = d_2;
    let _e63 = spread_3;
    let _e64 = localSky(_e61, 186f, _e63);
    stars = (_e59 + (0.51f * _e64));
    let _e68 = diffuse;
    let _e69 = stars;
    return max((_e68 + _e69), vec3(0f));
}

fn plasmaColor(g: f32, radius: f32, band: f32) -> vec3<f32> {
    var g_1: f32;
    var radius_1: f32;
    var band_1: f32;
    var outer: vec3<f32> = vec3<f32>(0.89f, 0.134f, 0.025f);
    var inner: vec3<f32> = vec3<f32>(1f, 0.58f, 0.22f);
    var peak: f32;

    g_1 = g;
    radius_1 = radius;
    band_1 = band;
    let _e20 = band_1;
    if (_e20 == 5f) {
        {
            outer = vec3<f32>(0.66f, 0.037f, 0.008f);
            inner = vec3<f32>(1f, 0.47f, 0.07f);
        }
    }
    let _e31 = band_1;
    let _e34 = band_1;
    if ((_e31 > 1.5f) && (_e34 < 4.5f)) {
        {
            outer = vec3<f32>(0.28f, 0.11f, 0.73f);
            inner = vec3<f32>(0.38f, 0.72f, 1f);
        }
    }
    let _e46 = band_1;
    if (_e46 == 1f) {
        {
            outer = vec3<f32>(0.72f, 0.085f, 0.037f);
            inner = vec3<f32>(1f, 0.38f, 0.21f);
        }
    }
    let _e59 = radius_1;
    let _e65 = g_1;
    let _e70 = sat(((1.04f - (0.21f * (_e59 - 1.7f))) + (0.77f * (_e65 - 1f))));
    peak = _e70;
    let _e72 = outer;
    let _e73 = inner;
    let _e74 = peak;
    return mix(_e72, _e73, vec3(_e74));
}

fn renderBody(ro: vec3<f32>, rd: vec3<f32>) -> vec4<f32> {
    var ro_1: vec3<f32>;
    var rd_1: vec3<f32>;
    var r0_: f32;
    var radial: vec3<f32>;
    var radialDir: f32;
    var across: vec3<f32>;
    var tangentDir: f32;
    var observer: f32;
    var impact: f32;
    var transverse: vec3<f32>;
    var axis: vec3<f32>;
    var e1_: vec3<f32>;
    var e2_: vec3<f32>;
    var quality: f32;
    var band_2: f32;
    var h0_: f32;
    var invR: f32;
    var derivative: f32;
    var phi: f32 = 0f;
    var trans: f32 = 1f;
    var light: vec3<f32> = vec3(0f);
    var escaped: bool = false;
    var n: i32 = 0i;
    var h_2: f32;
    var nextUV: vec2<f32>;
    var ir_2: f32;
    var a_8: f32;
    var c_3: f32;
    var s_1: f32;
    var here: vec3<f32>;
    var r: f32;
    var height: f32;
    var profile: f32;
    var lapse: f32;
    var tangent: vec3<f32>;
    var backward: vec3<f32>;
    var spin: vec3<f32>;
    var beta: f32;
    var doppler: f32;
    var g_2: f32;
    var frame: vec3<f32>;
    var p_9: vec3<f32>;
    var q_3: vec3<f32>;
    var w_1: vec3<f32>;
    var coarse: f32;
    var local: f32;
    var fine_1: f32;
    var local_1: f32;
    var flicker: f32;
    var structure: f32;
    var lengthLocal: f32;
    var column: f32;
    var delta: f32;
    var local_2: f32;
    var blend: f32;
    var opacity: f32;
    var local_3: f32;
    var local_4: f32;
    var gain: f32;
    var outDir: vec3<f32>;
    var spread_4: f32;
    var sky: vec3<f32>;

    ro_1 = ro;
    rd_1 = rd;
    let _e8 = ro_1;
    r0_ = length(_e8);
    let _e11 = r0_;
    if (_e11 < 1.005f) {
        return vec4<f32>(0f, 0f, 0f, 1f);
    }
    let _e19 = ro_1;
    let _e20 = r0_;
    radial = (_e19 / vec3(_e20));
    let _e24 = radial;
    let _e25 = rd_1;
    radialDir = clamp(dot(_e24, _e25), -1f, 1f);
    let _e32 = rd_1;
    let _e33 = radial;
    let _e34 = radialDir;
    across = (_e32 - (_e33 * _e34));
    let _e38 = across;
    tangentDir = length(_e38);
    let _e43 = r0_;
    observer = sqrt((1f - (1f / _e43)));
    let _e49 = r0_;
    let _e50 = tangentDir;
    let _e52 = observer;
    impact = max(0.00001f, ((_e49 * _e50) / _e52));
    let _e56 = impact;
    let _e59 = radialDir;
    let _e62 = r0_;
    if ((_e56 > 14f) || ((_e59 >= 0f) && (_e62 > 12f))) {
        return vec4(0f);
    }
    let _e69 = across;
    let _e70 = tangentDir;
    transverse = (_e69 / vec3(max(_e70, 0.0000001f)));
    axis = normalize(vec3<f32>(0.654f, 0.14f, 0.739f));
    let _e86 = axis;
    e1_ = normalize(cross(vec3<f32>(0f, 0f, 1f), _e86));
    let _e90 = axis;
    let _e91 = e1_;
    e2_ = cross(_e90, _e91);
    let _e96 = global.u[8];
    quality = _e96.x;
    let _e101 = global.u[8];
    band_2 = _e101.y;
    let _e106 = quality;
    h0_ = mix(0.194f, 0.066f, _e106);
    let _e111 = global.u[8];
    if (_e111.w < 25f) {
        let _e115 = h0_;
        h0_ = max(_e115, 0.146f);
    }
    let _e119 = r0_;
    invR = (1f / _e119);
    let _e122 = radialDir;
    let _e124 = impact;
    derivative = (-(_e122) / _e124);
    loop {
        let _e138 = n;
        if !((_e138 < 152i)) {
            break;
        }
        {
            let _e145 = h0_;
            let _e147 = derivative;
            h_2 = min(_e145, (0.1f / max(abs(_e147), 0.001f)));
            let _e154 = invR;
            let _e155 = derivative;
            let _e156 = h_2;
            let _e157 = orbitRK4_(_e154, _e155, _e156);
            nextUV = _e157;
            let _e159 = nextUV;
            if (_e159.x <= 0f) {
                {
                    let _e163 = phi;
                    let _e164 = h_2;
                    let _e165 = invR;
                    let _e168 = invR;
                    let _e169 = nextUV;
                    phi = (_e163 + ((_e164 * _e165) / max(0.000001f, (_e168 - _e169.x))));
                    escaped = true;
                    break;
                }
            }
            let _e177 = invR;
            let _e178 = nextUV;
            ir_2 = (0.5f * (_e177 + _e178.x));
            let _e183 = ir_2;
            let _e186 = ir_2;
            if ((_e183 > 0.129f) && (_e186 < 0.985f)) {
                {
                    let _e190 = phi;
                    let _e192 = h_2;
                    a_8 = (_e190 + (0.5f * _e192));
                    let _e196 = a_8;
                    c_3 = cos(_e196);
                    let _e199 = a_8;
                    s_1 = sin(_e199);
                    let _e202 = radial;
                    let _e203 = c_3;
                    let _e205 = transverse;
                    let _e206 = s_1;
                    here = ((_e202 * _e203) + (_e205 * _e206));
                    let _e211 = ir_2;
                    r = (1f / _e211);
                    let _e214 = axis;
                    let _e215 = here;
                    height = dot(_e214, _e215);
                    let _e218 = r;
                    let _e224 = sq((log((_e218 / 1.94f)) / 0.395f));
                    let _e226 = height;
                    let _e229 = sq((_e226 / 0.275f));
                    let _e235 = r;
                    profile = (exp((-(_e224) - _e229)) * (1f - smoothstep(5.1f, 7.7f, _e235)));
                    let _e240 = profile;
                    if (_e240 > 0.00028f) {
                        {
                            let _e244 = ir_2;
                            lapse = sqrt((1f - _e244));
                            let _e248 = transverse;
                            let _e249 = c_3;
                            let _e251 = radial;
                            let _e252 = s_1;
                            tangent = ((_e248 * _e249) - (_e251 * _e252));
                            let _e258 = derivative;
                            let _e259 = nextUV;
                            let _e263 = here;
                            let _e265 = ir_2;
                            let _e266 = lapse;
                            let _e268 = tangent;
                            backward = normalize((((-0.5f * (_e258 + _e259.y)) * _e263) + ((_e265 * _e266) * _e268)));
                            let _e273 = axis;
                            let _e274 = here;
                            spin = normalize(cross(_e273, _e274));
                            let _e281 = ir_2;
                            let _e285 = ir_2;
                            beta = min(0.43f, (0.58f * sqrt(((0.5f * _e281) / max(0.25f, (1f - _e285))))));
                            let _e294 = beta;
                            let _e295 = beta;
                            let _e300 = beta;
                            let _e301 = spin;
                            let _e302 = backward;
                            doppler = (sqrt((1f - (_e294 * _e295))) / (1f + (_e300 * dot(_e301, _e302))));
                            let _e308 = lapse;
                            let _e309 = observer;
                            let _e311 = doppler;
                            g_2 = ((_e308 / _e309) * _e311);
                            let _e314 = here;
                            let _e315 = e1_;
                            let _e317 = here;
                            let _e318 = e2_;
                            let _e320 = height;
                            let _e322 = r;
                            frame = (vec3<f32>(dot(_e314, _e315), dot(_e317, _e318), _e320) * _e322);
                            let _e325 = frame;
                            let _e328 = global.u[9];
                            let _e331 = spinZ(_e325, -(_e328.x));
                            p_9 = _e331;
                            let _e333 = frame;
                            let _e336 = global.u[9];
                            let _e339 = spinZ(_e333, -(_e336.y));
                            q_3 = _e339;
                            let _e341 = frame;
                            let _e344 = global.u[9];
                            let _e347 = spinZ(_e341, -(_e344.z));
                            w_1 = _e347;
                            let _e349 = p_9;
                            let _e352 = noise3_((_e349 * 1.1f));
                            let _e353 = q_3;
                            let _e356 = noise3_((_e353 * 1.06f));
                            let _e359 = r;
                            coarse = mix(_e352, _e356, smoothstep(2.8f, 4.7f, _e359));
                            let _e363 = quality;
                            if (_e363 > 0.26f) {
                                let _e366 = w_1;
                                let _e369 = coarse;
                                let _e374 = noise3_(((_e366 * 3.1f) + vec3((_e369 * 2f))));
                                local = _e374;
                            } else {
                                local = 0.5f;
                            }
                            let _e377 = local;
                            fine_1 = _e377;
                            let _e379 = quality;
                            if (_e379 > 0.56f) {
                                let _e382 = p_9;
                                let _e385 = fine_1;
                                let _e388 = noise3_(((_e382 * 8.3f) + vec3(_e385)));
                                local_1 = _e388;
                            } else {
                                local_1 = 0.5f;
                            }
                            let _e391 = local_1;
                            flicker = _e391;
                            let _e396 = coarse;
                            let _e402 = fine_1;
                            let _e408 = flicker;
                            structure = max(0.1f, (((0.94f + (1.44f * (_e396 - 0.5f))) + (0.78f * (_e402 - 0.5f))) + (0.49f * (_e408 - 0.5f))));
                            let _e415 = h_2;
                            let _e416 = r;
                            let _e418 = r;
                            let _e420 = impact;
                            let _e421 = lapse;
                            lengthLocal = (((_e415 * _e416) * _e418) / (_e420 * _e421));
                            let _e425 = profile;
                            let _e426 = structure;
                            let _e428 = lengthLocal;
                            column = ((_e425 * _e426) * _e428);
                            let _e431 = column;
                            let _e432 = g_2;
                            let _e434 = g_2;
                            let _e436 = g_2;
                            delta = (((_e431 * _e432) * _e434) * _e436);
                            let _e439 = light;
                            let _e440 = trans;
                            let _e441 = delta;
                            let _e443 = g_2;
                            let _e444 = r;
                            let _e445 = band_2;
                            let _e446 = plasmaColor(_e443, _e444, _e445);
                            light = (_e439 + ((_e440 * _e441) * _e446));
                            let _e449 = trans;
                            let _e450 = column;
                            let _e452 = band_2;
                            if (_e452 == 5f) {
                                local_2 = 0.13f;
                            } else {
                                local_2 = 0.056f;
                            }
                            let _e458 = local_2;
                            trans = (_e449 * exp((-(_e450) * _e458)));
                        }
                    }
                }
            }
            let _e462 = nextUV;
            invR = _e462.x;
            let _e464 = nextUV;
            derivative = _e464.y;
            let _e466 = phi;
            let _e467 = h_2;
            phi = (_e466 + _e467);
            let _e469 = invR;
            let _e472 = phi;
            if ((_e469 >= 1f) || (_e472 > 10f)) {
                break;
            }
        }
        continuing {
            let _e142 = n;
            n = (_e142 + 1i);
        }
    }
    let _e479 = impact;
    blend = (1f - smoothstep(6.5f, 13.8f, _e479));
    let _e483 = blend;
    opacity = _e483;
    let _e487 = global.u[8];
    if (_e487.z > 0.5f) {
        local_4 = 0.49f;
    } else {
        let _e492 = band_2;
        if (_e492 == 0f) {
            local_3 = 0.045f;
        } else {
            local_3 = 0.28f;
        }
        let _e498 = local_3;
        local_4 = _e498;
    }
    let _e500 = local_4;
    gain = _e500;
    let _e502 = light;
    let _e503 = gain;
    light = (_e502 * _e503);
    let _e505 = escaped;
    if _e505 {
        {
            let _e506 = radial;
            let _e507 = phi;
            let _e510 = transverse;
            let _e511 = phi;
            outDir = ((_e506 * cos(_e507)) + (_e510 * sin(_e511)));
            let _e519 = global.u[0];
            spread_4 = clamp((195f / _e519.z), 0.01f, 0.81f);
            let _e526 = outDir;
            let _e527 = spread_4;
            let _e528 = distantLight(_e526, _e527);
            sky = _e528;
            let _e530 = light;
            let _e531 = sky;
            let _e532 = blend;
            let _e534 = trans;
            light = (_e530 + ((_e531 * _e532) * _e534));
        }
    }
    let _e537 = light;
    let _e540 = max(_e537, vec3(0f));
    let _e541 = opacity;
    return vec4<f32>(_e540.x, _e540.y, _e540.z, _e541);
}

fn main_1() {
    var q_4: vec2<f32>;
    var rd_2: vec3<f32>;

    let _e4 = vUV_1;
    let _e10 = global.u[0];
    q_4 = ((_e4 - vec2(0.5f)) * _e10.xy);
    let _e16 = global.u[1];
    let _e18 = q_4;
    let _e23 = global.u[2];
    let _e25 = q_4;
    let _e31 = global.u[3];
    let _e35 = global.u[0];
    rd_2 = normalize((((_e16.xyz * _e18.x) + (_e23.xyz * _e25.y)) + (_e31.xyz * _e35.z)));
    let _e43 = global.u[4];
    let _e45 = rd_2;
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
