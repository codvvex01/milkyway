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

fn gauss(v_2: f32, width: f32) -> f32 {
    var v_3: f32;
    var width_1: f32;

    v_3 = v_2;
    width_1 = width;
    let _e8 = v_3;
    let _e9 = width_1;
    let _e11 = sq((_e8 / _e9));
    return exp(-(_e11));
}

fn ball(p_8: vec3<f32>, radius: f32) -> f32 {
    var p_9: vec3<f32>;
    var radius_1: f32;

    p_9 = p_8;
    radius_1 = radius;
    let _e8 = p_9;
    let _e9 = p_9;
    let _e12 = radius_1;
    let _e13 = radius_1;
    return exp((-(dot(_e8, _e9)) / (_e12 * _e13)));
}

fn segment(p_10: vec3<f32>, a_7: vec3<f32>, b_1: vec3<f32>, ra: f32, rb: f32) -> f32 {
    var p_11: vec3<f32>;
    var a_8: vec3<f32>;
    var b_2: vec3<f32>;
    var ra_1: f32;
    var rb_1: f32;
    var d: vec3<f32>;
    var t: f32;

    p_11 = p_10;
    a_8 = a_7;
    b_2 = b_1;
    ra_1 = ra;
    rb_1 = rb;
    let _e14 = b_2;
    let _e15 = a_8;
    d = (_e14 - _e15);
    let _e18 = p_11;
    let _e19 = a_8;
    let _e21 = d;
    let _e23 = d;
    let _e24 = d;
    let _e27 = sat((dot((_e18 - _e19), _e21) / dot(_e23, _e24)));
    t = _e27;
    let _e29 = p_11;
    let _e30 = a_8;
    let _e32 = d;
    let _e33 = t;
    let _e37 = ra_1;
    let _e38 = rb_1;
    let _e39 = t;
    return (length(((_e29 - _e30) - (_e32 * _e33))) - mix(_e37, _e38, _e39));
}

fn turbulence(p_12: vec3<f32>, seed: f32, quality: f32) -> vec3<f32> {
    var p_13: vec3<f32>;
    var seed_1: f32;
    var quality_1: f32;
    var q_2: vec3<f32>;
    var n: f32;
    var f_1: f32;
    var g: f32;
    var local: f32;
    var h: f32;
    var local_1: f32;
    var j: f32;
    var local_2: f32;
    var k: f32;

    p_13 = p_12;
    seed_1 = seed;
    quality_1 = quality;
    let _e10 = p_13;
    let _e13 = seed_1;
    q_2 = ((_e10 * 3.35f) + vec3(_e13));
    let _e17 = q_2;
    let _e18 = noise3_(_e17);
    n = (_e18 - 0.5f);
    let _e22 = q_2;
    let _e23 = twist(_e22);
    let _e26 = n;
    q_2 = ((_e23 * 2.09f) + vec3((_e26 * 0.83f)));
    let _e31 = q_2;
    let _e32 = noise3_(_e31);
    f_1 = (_e32 - 0.5f);
    let _e36 = q_2;
    let _e37 = twist(_e36);
    let _e40 = f_1;
    q_2 = ((_e37 * 2.01f) + vec3(_e40));
    let _e43 = q_2;
    let _e44 = noise3_(_e43);
    g = (_e44 - 0.5f);
    let _e48 = q_2;
    let _e49 = twist(_e48);
    q_2 = (_e49 * 2.18f);
    let _e52 = quality_1;
    if (_e52 > 0.14f) {
        let _e55 = q_2;
        let _e56 = noise3_(_e55);
        local = (_e56 - 0.5f);
    } else {
        local = 0f;
    }
    let _e61 = local;
    h = _e61;
    let _e63 = q_2;
    let _e64 = twist(_e63);
    q_2 = (_e64 * 2.22f);
    let _e67 = quality_1;
    if (_e67 > 0.4f) {
        let _e70 = q_2;
        let _e71 = noise3_(_e70);
        local_1 = (_e71 - 0.5f);
    } else {
        local_1 = 0f;
    }
    let _e76 = local_1;
    j = _e76;
    let _e78 = quality_1;
    if (_e78 > 0.73f) {
        let _e81 = q_2;
        let _e82 = twist(_e81);
        let _e85 = noise3_((_e82 * 2.03f));
        local_2 = (_e85 - 0.5f);
    } else {
        local_2 = 0f;
    }
    let _e90 = local_2;
    k = _e90;
    let _e93 = n;
    let _e96 = f_1;
    let _e100 = g;
    let _e104 = h;
    let _e108 = j;
    let _e112 = k;
    let _e115 = f_1;
    let _e117 = h;
    let _e121 = k;
    let _e124 = g;
    let _e126 = j;
    let _e130 = h;
    return vec3<f32>(((((((0.54f * _e93) + (0.29f * _e96)) + (0.16f * _e100)) + (0.098f * _e104)) + (0.056f * _e108)) + (0.031f * _e112)), ((_e115 + (0.41f * _e117)) + (0.21f * _e121)), ((_e124 + (0.56f * _e126)) + (0.43f * _e130)));
}

fn planetary(p_14: vec3<f32>, f_2: vec3<f32>, kind: f32) -> vec4<f32> {
    var p_15: vec3<f32>;
    var f_3: vec3<f32>;
    var kind_1: f32;
    var helix: bool;
    var x: vec3<f32>;
    var local_3: f32;
    var radial: f32;
    var local_4: f32;
    var radius_2: f32;
    var shell: f32;
    var ring: f32;
    var warm: f32;
    var inner: f32;
    var clumps: f32;
    var streaks: f32;
    var knots: f32;
    var outer: f32;
    var innerShell: f32;
    var cavity: f32;

    p_15 = p_14;
    f_3 = f_2;
    kind_1 = kind;
    let _e10 = kind_1;
    helix = (_e10 > 7.5f);
    let _e14 = p_15;
    x = _e14;
    let _e16 = x;
    let _e19 = p_15;
    let _e23 = p_15;
    let _e28 = p_15;
    let _e32 = p_15;
    let _e36 = vec2<f32>(((0.855f * _e19.y) - (0.519f * _e23.z)), ((0.519f * _e28.y) + (0.855f * _e32.z)));
    x.y = _e36.x;
    x.z = _e36.y;
    let _e41 = x;
    let _e44 = x;
    let _e48 = x;
    let _e53 = x;
    let _e57 = x;
    let _e61 = vec2<f32>(((0.956f * _e44.x) + (0.293f * _e48.y)), ((0.956f * _e53.y) - (0.293f * _e57.x)));
    x.x = _e61.x;
    x.y = _e61.y;
    let _e66 = x;
    let _e69 = helix;
    if _e69 {
        local_3 = 1.09f;
    } else {
        local_3 = 1.32f;
    }
    let _e73 = local_3;
    radial = length((_e66.yz * vec2<f32>(1f, _e73)));
    let _e78 = helix;
    if _e78 {
        local_4 = 0.61f;
    } else {
        local_4 = 0.55f;
    }
    let _e82 = local_4;
    radius_2 = _e82;
    let _e84 = radial;
    let _e85 = radius_2;
    let _e88 = x;
    let _e90 = sq(_e88.x);
    let _e94 = f_3;
    let _e99 = f_3;
    shell = ((((_e84 - _e85) + (0.72f * _e90)) + (0.176f * _e94.x)) + (0.036f * _e99.y));
    let _e104 = shell;
    let _e106 = gauss(_e104, 0.11f);
    let _e107 = x;
    let _e110 = gauss(_e107.x, 0.36f);
    ring = (_e106 * _e110);
    let _e113 = shell;
    let _e117 = gauss((_e113 - 0.125f), 0.059f);
    let _e118 = x;
    let _e121 = gauss(_e118.x, 0.31f);
    warm = (_e117 * _e121);
    let _e124 = shell;
    let _e128 = gauss((_e124 + 0.116f), 0.15f);
    let _e129 = x;
    let _e132 = gauss(_e129.x, 0.35f);
    inner = (_e128 * _e132);
    let _e138 = f_3;
    let _e143 = f_3;
    clumps = max(0.04f, ((0.77f + (2.7f * _e138.y)) + (1.5f * _e143.z)));
    let _e149 = x;
    let _e156 = f_3;
    let _e160 = noise3_(((normalize((_e149 + vec3(0.00001f))) * 54f) + vec3(_e156.x)));
    streaks = _e160;
    let _e162 = streaks;
    let _e165 = sat((_e162 + 0.07f));
    let _e168 = ring;
    knots = (pow(_e165, 5f) * _e168);
    let _e171 = shell;
    let _e175 = gauss((_e171 - 0.294f), 0.04f);
    let _e176 = x;
    let _e179 = gauss(_e176.x, 0.36f);
    outer = (_e175 * _e179);
    let _e182 = helix;
    if _e182 {
        {
            let _e183 = warm;
            warm = (_e183 * 1.28f);
            let _e186 = radial;
            let _e189 = f_3;
            let _e195 = gauss(((_e186 - 0.36f) + (_e189.x * 0.11f)), 0.068f);
            let _e196 = x;
            let _e201 = gauss((_e196.x + 0.06f), 0.4f);
            innerShell = (_e195 * _e201);
            let _e204 = inner;
            let _e206 = innerShell;
            inner = (_e204 + (0.73f * _e206));
            let _e209 = knots;
            let _e211 = innerShell;
            let _e213 = streaks;
            knots = (_e209 + ((0.8f * _e211) * _e213));
        }
    }
    let _e216 = p_15;
    let _e218 = ball(_e216, 0.37f);
    cavity = _e218;
    let _e221 = warm;
    let _e224 = ring;
    let _e228 = outer;
    let _e231 = clumps;
    let _e234 = knots;
    let _e238 = ring;
    let _e241 = inner;
    let _e246 = clumps;
    let _e251 = cavity;
    let _e254 = inner;
    let _e258 = ring;
    let _e260 = knots;
    return vec4<f32>((((((1.09f * _e221) + (0.15f * _e224)) + (0.15f * _e228)) * _e231) + (0.52f * _e234)), (((0.56f * _e238) + (0.35f * _e241)) * (0.34f + (0.68f * _e246))), ((0.084f * _e251) + (0.054f * _e254)), ((0.27f * _e258) + (_e260 * 3.6f)));
}

fn remnant(p_16: vec3<f32>, f_4: vec3<f32>) -> vec4<f32> {
    var p_17: vec3<f32>;
    var f_5: vec3<f32>;
    var x_1: vec3<f32>;
    var r: f32;
    var envelope: f32;
    var strand: f32;
    var threads: f32;
    var silk: f32;
    var core: f32;
    var equatorial: f32;
    var torus: f32;
    var jet: f32;

    p_17 = p_16;
    f_5 = f_4;
    let _e8 = p_17;
    x_1 = _e8;
    let _e10 = x_1;
    let _e13 = p_17;
    let _e17 = p_17;
    let _e22 = p_17;
    let _e26 = p_17;
    let _e30 = vec2<f32>(((0.868f * _e13.y) - (0.497f * _e17.z)), ((0.497f * _e22.y) + (0.868f * _e26.z)));
    x_1.y = _e30.x;
    x_1.z = _e30.y;
    let _e35 = x_1;
    r = length((_e35 * vec3<f32>(1.38f, 1.14f, 1.51f)));
    let _e43 = r;
    let _e46 = f_5;
    let _e52 = gauss(((_e43 - 0.78f) + (_e46.x * 0.42f)), 0.16f);
    envelope = _e52;
    let _e54 = f_5;
    let _e57 = f_5;
    strand = abs((_e54.x + (0.098f * _e57.y)));
    let _e64 = strand;
    let _e66 = gauss(_e64, 0.041f);
    let _e69 = f_5;
    let _e72 = f_5;
    let _e77 = gauss((_e69.y + (0.08f * _e72.z)), 0.046f);
    let _e80 = envelope;
    let _e85 = f_5;
    let _e89 = f_5;
    threads = ((((1.74f * _e66) + (0.42f * _e77)) * _e80) * max(0.07f, ((0.7f + (1.9f * _e85.y)) + _e89.z)));
    let _e95 = r;
    let _e98 = f_5;
    let _e104 = gauss(((_e95 - 0.89f) + (_e98.x * 0.47f)), 0.041f);
    let _e107 = f_5;
    let _e110 = f_5;
    silk = (_e104 * max(0.03f, ((0.31f + _e107.y) + _e110.z)));
    let _e116 = r;
    let _e118 = gauss(_e116, 0.48f);
    core = _e118;
    let _e120 = x_1;
    equatorial = length((_e120.xy * vec2<f32>(0.84f, 1f)));
    let _e128 = equatorial;
    let _e132 = gauss((_e128 - 0.14f), 0.052f);
    let _e133 = x_1;
    let _e136 = gauss(_e133.z, 0.042f);
    torus = (_e132 * _e136);
    let _e139 = equatorial;
    let _e141 = gauss(_e139, 0.04f);
    let _e142 = x_1;
    let _e145 = gauss(_e142.z, 0.35f);
    jet = (_e141 * _e145);
    let _e149 = threads;
    let _e151 = silk;
    let _e156 = envelope;
    let _e160 = f_5;
    let _e166 = threads;
    let _e170 = core;
    let _e173 = torus;
    let _e177 = jet;
    let _e181 = threads;
    return vec4<f32>(((0.64f * _e149) + (_e151 * 0.94f)), (((0.103f * _e156) * max(0.05f, (0.81f + _e160.z))) + (0.12f * _e166)), (((0.29f * _e170) + (1.3f * _e173)) + (0.39f * _e177)), (0.81f * _e181));
}

fn columns(p_18: vec3<f32>) -> f32 {
    var p_19: vec3<f32>;
    var one: f32;
    var two: f32;
    var three: f32;
    var head: f32;

    p_19 = p_18;
    let _e6 = p_19;
    let _e20 = segment(_e6, vec3<f32>(0.018f, -0.48f, -0.64f), vec3<f32>(0.05f, -0.21f, 0.49f), 0.17f, 0.063f);
    one = _e20;
    let _e22 = p_19;
    let _e35 = segment(_e22, vec3<f32>(0.16f, -0.05f, -0.68f), vec3<f32>(0.12f, 0.11f, 0.24f), 0.135f, 0.059f);
    two = _e35;
    let _e37 = p_19;
    let _e50 = segment(_e37, vec3<f32>(0.02f, 0.31f, -0.68f), vec3<f32>(-0.06f, 0.39f, 0.01f), 0.11f, 0.048f);
    three = _e50;
    let _e52 = p_19;
    let _e65 = segment(_e52, vec3<f32>(0.04f, -0.26f, 0.31f), vec3<f32>(0.01f, -0.33f, 0.456f), 0.087f, 0.041f);
    head = _e65;
    let _e67 = one;
    let _e68 = two;
    let _e70 = three;
    let _e71 = head;
    return min(min(_e67, _e68), min(_e70, _e71));
}

fn horsehead(p_20: vec3<f32>) -> f32 {
    var p_21: vec3<f32>;
    var bank: f32;
    var neck: f32;
    var brow: f32;
    var nose: f32;
    var ear: f32;

    p_21 = p_20;
    let _e6 = p_21;
    let _e11 = p_21;
    let _e16 = p_21;
    bank = (((_e6.z + 0.36f) + (0.14f * _e11.y)) + (0.66f * abs(_e16.x)));
    let _e22 = p_21;
    let _e35 = segment(_e22, vec3<f32>(0.03f, 0.04f, -0.4f), vec3<f32>(0f, -0.025f, 0.25f), 0.26f, 0.145f);
    neck = _e35;
    let _e37 = p_21;
    let _e50 = segment(_e37, vec3<f32>(-0.02f, 0.04f, 0.3f), vec3<f32>(0.017f, -0.16f, 0.22f), 0.15f, 0.095f);
    brow = _e50;
    let _e52 = p_21;
    let _e65 = segment(_e52, vec3<f32>(0.015f, -0.14f, 0.2f), vec3<f32>(0.015f, -0.28f, 0.055f), 0.1f, 0.055f);
    nose = _e65;
    let _e67 = p_21;
    let _e78 = segment(_e67, vec3<f32>(0.02f, 0.07f, 0.29f), vec3<f32>(0.01f, 0.13f, 0.48f), 0.075f, 0.025f);
    ear = _e78;
    let _e80 = bank;
    let _e81 = neck;
    let _e83 = brow;
    let _e84 = nose;
    let _e87 = ear;
    return min(min(min(_e80, _e81), min(_e83, _e84)), _e87);
}

fn clouds(p_22: vec3<f32>, f_6: vec3<f32>, kind_2: f32, star: vec3<f32>, mu: f32) -> vec4<f32> {
    var p_23: vec3<f32>;
    var f_7: vec3<f32>;
    var kind_3: f32;
    var star_1: vec3<f32>;
    var mu_1: f32;
    var r_1: f32;
    var d_1: f32;
    var grain: f32;
    var cloud: f32 = 0f;
    var hot: f32 = 0f;
    var warm_1: f32 = 0f;
    var scatterLight: f32 = 0f;
    var surface: f32 = 0f;
    var depth: f32 = 0f;
    var local_5: f32;
    var local_6: f32;
    var shell_1: f32;
    var local_7: f32;
    var wd: f32;
    var distance: f32;
    var backdrop: f32;
    var local_8: f32;
    var local_9: f32;
    var haze: f32;
    var primary: f32;
    var cavity_1: f32;
    var turbulent: f32;
    var ridge: f32;
    var dark: f32;
    var grazing: f32;
    var outer_1: f32;
    var surrounding: f32;
    var excited: f32;
    var direct: f32;
    var seek: vec3<f32>;
    var column: f32;
    var ion: f32;
    var g_1: f32 = 0.48f;
    var phase: f32;
    var reflected: f32;
    var local_10: f32;
    var center: f32;

    p_23 = p_22;
    f_7 = f_6;
    kind_3 = kind_2;
    star_1 = star;
    mu_1 = mu;
    let _e14 = p_23;
    r_1 = length(_e14);
    let _e17 = star_1;
    let _e18 = p_23;
    d_1 = length((_e17 - _e18));
    let _e24 = f_7;
    let _e29 = f_7;
    grain = clamp(((0.99f + (1.22f * _e24.y)) + (0.76f * _e29.z)), 0.12f, 2.4f);
    let _e49 = kind_3;
    let _e52 = kind_3;
    let _e56 = kind_3;
    if (((_e49 == 2f) || (_e52 == 3f)) || (_e56 == 4f)) {
        {
            let _e60 = kind_3;
            if (_e60 == 2f) {
                let _e63 = p_23;
                let _e64 = horsehead(_e63);
                local_6 = _e64;
            } else {
                let _e65 = p_23;
                let _e66 = kind_3;
                if (_e66 == 3f) {
                    local_5 = 1.62f;
                } else {
                    local_5 = 1f;
                }
                let _e72 = local_5;
                let _e74 = columns((_e65 * _e72));
                local_6 = _e74;
            }
            let _e76 = local_6;
            shell_1 = _e76;
            let _e78 = kind_3;
            if (_e78 == 2f) {
                local_7 = 0.26f;
            } else {
                local_7 = 0.27f;
            }
            let _e84 = local_7;
            wd = _e84;
            let _e86 = shell_1;
            let _e87 = wd;
            let _e88 = f_7;
            let _e93 = f_7;
            let _e98 = f_7;
            distance = (((_e86 + (_e87 * _e88.x)) + (0.046f * _e93.y)) + (0.024f * _e98.z));
            let _e107 = distance;
            cloud = (1f - smoothstep(-0.032f, 0.036f, _e107));
            let _e110 = distance;
            let _e114 = gauss((_e110 - 0.019f), 0.031f);
            let _e115 = grain;
            surface = (_e114 * _e115);
            let _e117 = p_23;
            let _e122 = f_7;
            let _e127 = gauss(((_e117.x + 0.33f) + (0.66f * _e122.x)), 0.26f);
            let _e129 = p_23;
            let _e134 = f_7;
            let _e139 = sat(((0.95f - (_e129.y * 0.46f)) - (_e134.y * 0.86f)));
            backdrop = (_e127 * _e139);
            let _e142 = backdrop;
            let _e146 = f_7;
            let _e156 = f_7;
            warm_1 = ((_e142 * (0.09f + (0.83f * max(0f, (_e146.x + 0.32f))))) * (0.77f + (0.76f * _e156.y)));
            let _e161 = kind_3;
            if (_e161 == 2f) {
                let _e165 = backdrop;
                local_8 = (0.018f * _e165);
            } else {
                let _e168 = backdrop;
                let _e172 = p_23;
                let _e176 = f_7;
                let _e179 = sat(((0.92f + (0.67f * _e172.z)) + _e176.x));
                local_8 = ((0.54f * _e168) * _e179);
            }
            let _e182 = local_8;
            hot = _e182;
            let _e183 = warm_1;
            let _e184 = surface;
            let _e187 = p_23;
            let _e191 = sat((_e187.z + 0.51f));
            warm_1 = (_e183 + (_e184 * (0.37f + (0.7f * _e191))));
            let _e196 = surface;
            let _e197 = kind_3;
            if (_e197 == 2f) {
                local_9 = 0.044f;
            } else {
                local_9 = 0.16f;
            }
            let _e203 = local_9;
            let _e205 = p_23;
            let _e209 = sat((_e205.z + 0.64f));
            scatterLight = ((_e196 * _e203) * _e209);
            let _e211 = cloud;
            let _e214 = grain;
            depth = (_e211 * (9f + (11f * _e214)));
            let _e218 = kind_3;
            if (_e218 == 3f) {
                {
                    let _e221 = r_1;
                    let _e225 = f_7;
                    let _e230 = gauss(((_e221 - 0.63f) + (0.49f * _e225.x)), 0.18f);
                    let _e231 = grain;
                    haze = (_e230 * _e231);
                    let _e234 = hot;
                    let _e235 = haze;
                    hot = (_e234 + (_e235 * 0.22f));
                    let _e239 = warm_1;
                    let _e240 = haze;
                    warm_1 = (_e239 + (_e240 * 0.53f));
                    let _e244 = depth;
                    let _e247 = f_7;
                    let _e251 = haze;
                    depth = (_e244 + ((1.2f * max(0f, _e247.y)) * _e251));
                }
            }
        }
    } else {
        {
            let _e254 = p_23;
            let _e255 = star_1;
            primary = length(((_e254 - _e255) * vec3<f32>(1.24f, 0.94f, 1.14f)));
            let _e265 = primary;
            let _e268 = f_7;
            let _e273 = f_7;
            cavity_1 = (((0.43f - _e265) + (1.26f * _e268.x)) + (0.072f * _e273.y));
            let _e278 = kind_3;
            if (_e278 == 5f) {
                let _e281 = cavity_1;
                let _e283 = p_23;
                let _e292 = f_7;
                cavity_1 = max(_e281, ((0.36f - length((_e283 - vec3<f32>(0.09f, 0.49f, 0.28f)))) + (0.96f * _e292.x)));
            }
            let _e298 = f_7;
            let _e302 = f_7;
            let _e307 = f_7;
            turbulent = (((0.86f * _e298.x) + (0.23f * _e302.y)) + (0.09f * _e307.z));
            let _e312 = p_23;
            let _e317 = p_23;
            let _e322 = p_23;
            let _e326 = turbulent;
            ridge = ((((_e312.z + 0.23f) - (0.38f * _e317.y)) + (0.32f * _e322.x)) + _e326);
            let _e329 = kind_3;
            if (_e329 == 5f) {
                let _e332 = p_23;
                let _e337 = p_23;
                let _e342 = p_23;
                let _e349 = turbulent;
                ridge = ((((_e332.z + 0.1f) - (0.14f * _e337.y)) + (sin((7f * _e342.y)) * 0.091f)) + (_e349 * 0.69f));
            }
            let _e357 = ridge;
            dark = (1f - smoothstep(-0.27f, 0.065f, _e357));
            let _e361 = ridge;
            let _e365 = gauss((_e361 - 0.016f), 0.077f);
            grazing = _e365;
            let _e367 = r_1;
            let _e371 = gauss((_e367 - 0.51f), 0.29f);
            outer_1 = _e371;
            let _e375 = r_1;
            surrounding = smoothstep(0.12f, 0.58f, _e375);
            let _e378 = cavity_1;
            let _e382 = gauss((_e378 + 0.036f), 0.132f);
            let _e383 = grain;
            surface = (_e382 * _e383);
            let _e385 = dark;
            let _e388 = surrounding;
            let _e393 = surrounding;
            let _e395 = turbulent;
            let _e398 = sat((_e395 * 2f));
            cloud = ((_e385 * (0.4f + (0.68f * _e388))) + ((0.66f * _e393) * _e398));
            let _e401 = cloud;
            let _e404 = grain;
            depth = (_e401 * (4.4f + (3.1f * _e404)));
            let _e408 = primary;
            let _e410 = gauss(_e408, 0.35f);
            let _e413 = grain;
            excited = (_e410 * (0.44f + (0.68f * _e413)));
            let _e419 = surface;
            let _e421 = outer_1;
            let _e424 = grain;
            let _e428 = grazing;
            let _e430 = grain;
            warm_1 = (((0.46f * _e419) + ((_e421 * 0.079f) * _e424)) + ((0.36f * _e428) * _e430));
            let _e434 = excited;
            let _e437 = surface;
            let _e439 = cavity_1;
            let _e442 = sat((_e439 + 0.54f));
            hot = ((0.31f * _e434) + ((0.19f * _e437) * _e442));
            let _e446 = excited;
            let _e449 = surrounding;
            let _e451 = grain;
            scatterLight = ((0.19f * _e446) + ((0.045f * _e449) * _e451));
            let _e454 = kind_3;
            if (_e454 == 5f) {
                {
                    let _e457 = hot;
                    let _e459 = p_23;
                    let _e463 = sat((_e459.z + 0.49f));
                    let _e465 = grain;
                    let _e467 = outer_1;
                    hot = (_e457 + (((0.17f * _e463) * _e465) * _e467));
                    let _e470 = warm_1;
                    let _e472 = ridge;
                    let _e474 = gauss(_e472, 0.067f);
                    let _e476 = grain;
                    warm_1 = (_e470 + ((0.56f * _e474) * _e476));
                }
            }
        }
    }
    let _e479 = cloud;
    let _e483 = d_1;
    direct = exp((-(_e479) * (0.62f + (1.57f * _e483))));
    let _e491 = global.u[9];
    let _e495 = depth;
    if ((_e491.z > 0.2f) && (_e495 > 0.04f)) {
        {
            let _e499 = p_23;
            let _e500 = star_1;
            let _e508 = global.u[8];
            seek = ((mix(_e499, _e500, vec3(0.19f)) * 5.3f) + vec3(_e508.y));
            let _e514 = seek;
            let _e515 = noise3_(_e514);
            column = max(0f, (_e515 - 0.35f));
            let _e522 = global.u[9];
            if (_e522.z > 0.66f) {
                let _e526 = column;
                let _e529 = seek;
                let _e532 = noise3_((_e529 * 0.72f));
                column = (_e526 + (0.67f * max(0f, (_e532 - 0.39f))));
            }
            let _e538 = direct;
            let _e539 = column;
            let _e542 = d_1;
            direct = (_e538 * exp(((-(_e539) * (1f + _e542)) * 1.6f)));
        }
    }
    let _e551 = d_1;
    let _e552 = d_1;
    let _e556 = sat((0.092f / (0.064f + (_e551 * _e552))));
    ion = _e556;
    let _e561 = g_1;
    let _e562 = g_1;
    let _e567 = g_1;
    let _e568 = g_1;
    let _e572 = g_1;
    let _e574 = mu_1;
    phase = ((1f - (_e561 * _e562)) / pow(max(0.002f, ((1f + (_e567 * _e568)) - ((2f * _e572) * _e574))), 1.5f));
    let _e582 = scatterLight;
    let _e585 = phase;
    let _e591 = ion;
    let _e596 = surface;
    let _e598 = ion;
    reflected = (((_e582 * (0.6f + (0.41f * _e585))) * (0.58f + (1.9f * _e591))) + ((0.09f * _e596) * _e598));
    let _e602 = kind_3;
    if (_e602 == 1f) {
        let _e606 = d_1;
        let _e608 = gauss(_e606, 0.11f);
        let _e611 = d_1;
        let _e613 = gauss(_e611, 0.042f);
        local_10 = ((0.17f * _e608) + (0.34f * _e613));
    } else {
        local_10 = 0f;
    }
    let _e618 = local_10;
    center = _e618;
    let _e620 = warm_1;
    let _e621 = direct;
    let _e625 = ion;
    let _e629 = hot;
    let _e630 = direct;
    let _e634 = ion;
    let _e638 = reflected;
    let _e639 = center;
    let _e641 = direct;
    let _e643 = depth;
    return vec4<f32>(((_e620 * _e621) * (0.74f + (0.94f * _e625))), ((_e629 * _e630) * (0.68f + (1.36f * _e634))), ((_e638 + _e639) * _e641), _e643);
}

fn emission(v_4: vec4<f32>, kind_4: f32, band: f32) -> vec3<f32> {
    var v_5: vec4<f32>;
    var kind_5: f32;
    var band_1: f32;
    var hydrogen: vec3<f32> = vec3<f32>(1f, 0.165f, 0.127f);
    var oxygen: vec3<f32> = vec3<f32>(0.105f, 0.69f, 0.79f);
    var continuum: vec3<f32> = vec3<f32>(0.42f, 0.54f, 1f);
    var local_11: f32;

    v_5 = v_4;
    kind_5 = kind_4;
    band_1 = band;
    let _e25 = kind_5;
    if (_e25 == 6f) {
        hydrogen = vec3<f32>(1f, 0.31f, 0.088f);
    }
    let _e32 = kind_5;
    let _e35 = kind_5;
    if ((_e32 == 4f) || (_e35 == 5f)) {
        hydrogen = vec3<f32>(1f, 0.295f, 0.062f);
    }
    let _e43 = kind_5;
    if (_e43 == 2f) {
        hydrogen = vec3<f32>(0.94f, 0.085f, 0.098f);
    }
    let _e50 = band_1;
    if (_e50 < 0.5f) {
        let _e53 = v_5;
        let _e55 = hydrogen;
        let _e57 = v_5;
        let _e59 = oxygen;
        let _e62 = v_5;
        let _e64 = continuum;
        return (((_e53.x * _e55) + (_e57.y * _e59)) + (_e62.z * _e64));
    }
    let _e67 = band_1;
    if (_e67 < 1.5f) {
        let _e75 = v_5;
        let _e79 = v_5;
        let _e88 = v_5;
        let _e90 = v_5;
        return ((vec3<f32>(1f, 0.29f, 0.047f) * ((0.56f * _e75.x) + (0.046f * _e79.w))) + (vec3<f32>(0.15f, 0.55f, 1f) * (_e88.y + _e90.z)));
    }
    let _e95 = band_1;
    if (_e95 < 3.5f) {
        let _e102 = v_5;
        let _e106 = v_5;
        let _e114 = v_5;
        return ((vec3<f32>(0.09f, 0.48f, 1f) * ((_e102.x * 0.53f) + _e106.y)) + (vec3<f32>(0.76f, 0.38f, 1f) * _e114.z));
    }
    let _e118 = band_1;
    if (_e118 < 4.5f) {
        let _e125 = v_5;
        let _e127 = v_5;
        let _e133 = kind_5;
        if (_e133 == 6f) {
            local_11 = 1.24f;
        } else {
            local_11 = 0.31f;
        }
        let _e139 = local_11;
        return ((vec3<f32>(0.24f, 0.48f, 0.95f) * (_e125.y + (_e127.z * 1.35f))) * _e139);
    }
    let _e146 = v_5;
    let _e150 = v_5;
    let _e155 = v_5;
    let _e164 = v_5;
    return ((vec3<f32>(1f, 0.27f, 0.074f) * (((0.8f * _e146.x) + (0.32f * _e150.y)) + (0.018f * _e155.w))) + (vec3<f32>(0.38f, 0.57f, 1f) * _e164.z));
}

fn renderBody(ro: vec3<f32>, rd: vec3<f32>) -> vec4<f32> {
    var ro_1: vec3<f32>;
    var rd_1: vec3<f32>;
    var center_1: f32;
    var closest: vec3<f32>;
    var impact2_: f32;
    var halfChord: f32;
    var start: f32;
    var end: f32;
    var kind_6: f32;
    var seed_2: f32;
    var band_2: f32;
    var quality_2: f32;
    var samples: f32;
    var stepSize: f32;
    var light: vec3<f32> = vec3<f32>(0.07f, -0.04f, 0.04f);
    var T: f32 = 1f;
    var sum: vec3<f32> = vec3(0f);
    var jitter: f32;
    var depthToStar: f32;
    var starRadius: f32;
    var starT: f32 = 1f;
    var i_1: i32 = 0i;
    var t_1: f32;
    var p_24: vec3<f32>;
    var falloff: f32;
    var f_8: vec3<f32>;
    var v_6: vec4<f32>;
    var local_12: f32;
    var tau: f32;
    var transmit: f32;
    var local_13: f32;
    var integral: f32;
    var local_14: f32;
    var local_15: f32;
    var local_16: f32;
    var gain: f32;
    var rgb: vec3<f32>;
    var px: f32;
    var source: f32;

    ro_1 = ro;
    rd_1 = rd;
    let _e8 = ro_1;
    let _e9 = rd_1;
    center_1 = -(dot(_e8, _e9));
    let _e13 = ro_1;
    let _e14 = center_1;
    let _e15 = rd_1;
    closest = (_e13 + (_e14 * _e15));
    let _e19 = closest;
    let _e20 = closest;
    impact2_ = dot(_e19, _e20);
    let _e23 = impact2_;
    if (_e23 >= 1f) {
        return vec4(0f);
    }
    let _e29 = impact2_;
    halfChord = sqrt((1f - _e29));
    let _e34 = center_1;
    let _e35 = halfChord;
    start = max(0f, (_e34 - _e35));
    let _e39 = center_1;
    let _e40 = halfChord;
    end = (_e39 + _e40);
    let _e43 = start;
    let _e44 = end;
    if (_e43 >= _e44) {
        return vec4(0f);
    }
    let _e50 = global.u[8];
    kind_6 = _e50.x;
    let _e55 = global.u[8];
    seed_2 = _e55.y;
    let _e60 = global.u[8];
    band_2 = _e60.z;
    let _e65 = global.u[9];
    quality_2 = _e65.y;
    let _e70 = global.u[9];
    let _e74 = quality_2;
    let _e78 = end;
    let _e79 = start;
    samples = ceil(((_e70.x * mix(0.52f, 1f, _e74)) * min(1f, (((_e78 - _e79) * 0.68f) + 0.21f))));
    let _e89 = end;
    let _e90 = start;
    let _e92 = samples;
    stepSize = ((_e89 - _e90) / max(_e92, 4f));
    let _e103 = kind_6;
    let _e106 = kind_6;
    let _e110 = kind_6;
    if (((_e103 == 2f) || (_e106 == 3f)) || (_e110 == 4f)) {
        light = vec3<f32>(-0.14f, 0.32f, 0.88f);
    }
    let _e119 = kind_6;
    if (_e119 == 5f) {
        light = vec3<f32>(-0.08f, -0.32f, 0.37f);
    }
    let _e128 = kind_6;
    if (_e128 >= 6f) {
        light = vec3(0f);
    }
    let _e138 = rd_1;
    let _e142 = hash31_(floor((_e138 * 8192f)));
    jitter = (_e142 - 0.5f);
    let _e146 = light;
    let _e147 = ro_1;
    let _e149 = rd_1;
    depthToStar = dot((_e146 - _e147), _e149);
    let _e152 = ro_1;
    let _e153 = rd_1;
    let _e154 = depthToStar;
    let _e157 = light;
    starRadius = length(((_e152 + (_e153 * _e154)) - _e157));
    loop {
        let _e165 = i_1;
        if !((_e165 < 128i)) {
            break;
        }
        {
            let _e172 = i_1;
            let _e174 = samples;
            let _e176 = T;
            if ((f32(_e172) >= _e174) || (_e176 < 0.008f)) {
                break;
            }
            let _e180 = start;
            let _e181 = stepSize;
            let _e182 = i_1;
            let _e187 = jitter;
            t_1 = (_e180 + (_e181 * ((f32(_e182) + 0.5f) + (0.26f * _e187))));
            let _e193 = ro_1;
            let _e194 = t_1;
            let _e195 = rd_1;
            p_24 = (_e193 + (_e194 * _e195));
            let _e202 = p_24;
            falloff = (1f - smoothstep(0.64f, 1f, length(_e202)));
            let _e207 = falloff;
            if (_e207 < 0.005f) {
                continue;
            }
            let _e210 = p_24;
            let _e211 = seed_2;
            let _e212 = quality_2;
            let _e213 = turbulence(_e210, _e211, _e212);
            f_8 = _e213;
            let _e215 = falloff;
            let _e219 = p_24;
            let _e222 = f_8;
            falloff = (_e215 * (1f - smoothstep(0.48f, 1f, (length(_e219) + (0.49f * _e222.x)))));
            v_6 = vec4(0f);
            let _e232 = kind_6;
            if (_e232 > 6.5f) {
                let _e235 = p_24;
                let _e236 = f_8;
                let _e237 = kind_6;
                let _e238 = planetary(_e235, _e236, _e237);
                v_6 = _e238;
            } else {
                let _e239 = kind_6;
                if (_e239 == 6f) {
                    let _e242 = p_24;
                    let _e243 = f_8;
                    let _e244 = remnant(_e242, _e243);
                    v_6 = _e244;
                } else {
                    let _e245 = p_24;
                    let _e246 = f_8;
                    let _e247 = kind_6;
                    let _e248 = light;
                    let _e249 = rd_1;
                    let _e250 = light;
                    let _e251 = p_24;
                    let _e258 = clouds(_e245, _e246, _e247, _e248, dot(_e249, normalize(((_e250 - _e251) + vec3(0.000001f)))));
                    v_6 = _e258;
                }
            }
            let _e259 = v_6;
            let _e261 = v_6;
            let _e265 = f_8;
            let _e270 = f_8;
            let _e276 = (_e261.xyz * max(0.05f, ((0.95f + (_e265.z * 0.79f)) + (_e270.y * 0.51f))));
            v_6.x = _e276.x;
            v_6.y = _e276.y;
            v_6.z = _e276.z;
            let _e284 = v_6;
            let _e289 = band_2;
            if (_e289 == 1f) {
                local_12 = 0.22f;
            } else {
                local_12 = 1f;
            }
            let _e295 = local_12;
            let _e297 = stepSize;
            let _e299 = falloff;
            tau = ((((max(0f, _e284.w) + 0.13f) * _e295) * _e297) * _e299);
            let _e302 = tau;
            transmit = exp(-(_e302));
            let _e306 = tau;
            if (_e306 < 0.0004f) {
                let _e311 = tau;
                local_13 = (1f - (0.5f * _e311));
            } else {
                let _e315 = transmit;
                let _e317 = tau;
                local_13 = ((1f - _e315) / _e317);
            }
            let _e320 = local_13;
            integral = _e320;
            let _e322 = sum;
            let _e323 = T;
            let _e324 = stepSize;
            let _e326 = falloff;
            let _e328 = integral;
            let _e330 = v_6;
            let _e331 = kind_6;
            let _e332 = band_2;
            let _e333 = emission(_e330, _e331, _e332);
            sum = (_e322 + ((((_e323 * _e324) * _e326) * _e328) * _e333));
            let _e336 = T;
            let _e337 = transmit;
            T = (_e336 * _e337);
            let _e339 = t_1;
            let _e340 = depthToStar;
            if (_e339 < _e340) {
                let _e342 = T;
                starT = _e342;
            }
        }
        continuing {
            let _e169 = i_1;
            i_1 = (_e169 + 1i);
        }
    }
    let _e345 = global.u[8];
    if (_e345.w > 0.5f) {
        let _e349 = kind_6;
        if (_e349 == 6f) {
            local_14 = 1.42f;
        } else {
            local_14 = 2.16f;
        }
        let _e355 = local_14;
        local_16 = _e355;
    } else {
        let _e356 = band_2;
        if (_e356 < 0.5f) {
            local_15 = 0.24f;
        } else {
            local_15 = 1f;
        }
        let _e362 = local_15;
        local_16 = _e362;
    }
    let _e364 = local_16;
    gain = _e364;
    let _e366 = sum;
    let _e367 = gain;
    rgb = (_e366 * _e367);
    let _e370 = depthToStar;
    let _e373 = kind_6;
    let _e377 = kind_6;
    if (((_e370 > 0f) && (_e373 != 4f)) && (_e377 != 2f)) {
        {
            let _e382 = depthToStar;
            let _e385 = global.u[0];
            px = max(0.00001f, (_e382 / _e385.z));
            let _e390 = starRadius;
            let _e392 = px;
            let _e394 = gauss(_e390, (1.09f * _e392));
            let _e396 = starRadius;
            let _e397 = px;
            let _e400 = gauss(_e396, (_e397 * 3.2f));
            source = (_e394 + (0.1f * _e400));
            let _e404 = kind_6;
            if (_e404 == 1f) {
                {
                    let _e407 = source;
                    let _e409 = ro_1;
                    let _e410 = rd_1;
                    let _e411 = depthToStar;
                    let _e414 = light;
                    let _e422 = px;
                    let _e425 = gauss(length((((_e409 + (_e410 * _e411)) - _e414) - vec3<f32>(0f, 0.018f, 0.012f))), (_e422 * 1.07f));
                    source = (_e407 + (0.76f * _e425));
                    let _e428 = source;
                    let _e430 = ro_1;
                    let _e431 = rd_1;
                    let _e432 = depthToStar;
                    let _e435 = light;
                    let _e444 = px;
                    let _e445 = gauss(length((((_e430 + (_e431 * _e432)) - _e435) - vec3<f32>(0f, -0.012f, 0.019f))), _e444);
                    source = (_e428 + (0.54f * _e445));
                }
            }
            let _e448 = rgb;
            let _e449 = starT;
            let _e450 = source;
            rgb = (_e448 + ((_e449 * _e450) * vec3<f32>(1.42f, 1.61f, 1.96f)));
        }
    }
    let _e458 = rgb;
    let _e461 = max(_e458, vec3(0f));
    let _e463 = T;
    return vec4<f32>(_e461.x, _e461.y, _e461.z, (1f - _e463));
}

fn main_1() {
    var q_3: vec2<f32>;
    var rd_2: vec3<f32>;

    let _e4 = vUV_1;
    let _e10 = global.u[0];
    q_3 = ((_e4 - vec2(0.5f)) * _e10.xy);
    let _e16 = global.u[1];
    let _e18 = q_3;
    let _e23 = global.u[2];
    let _e25 = q_3;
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
