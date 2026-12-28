struct U {
    u: array<vec4<f32>, 32>,
}

struct FragmentOutput {
    @location(0) frag: vec4<f32>,
}

const PI: f32 = 3.1415927f;
const TAU: f32 = 6.2831855f;

@group(0) @binding(0) 
var<uniform> global: U;
var<private> vUV_1: vec2<f32>;
var<private> frag: vec4<f32>;
@group(0) @binding(1) 
var sTex: sampler;
@group(0) @binding(2) 
var texSlot0_: texture_2d<f32>;
@group(0) @binding(3) 
var texSlot1_: texture_2d<f32>;
@group(0) @binding(4) 
var texSlot2_: texture_2d<f32>;

fn sat(v: f32) -> f32 {
    var v_1: f32;

    v_1 = v;
    let _e12 = v_1;
    return clamp(_e12, 0f, 1f);
}

fn sq(v_2: f32) -> f32 {
    var v_3: f32;

    v_3 = v_2;
    let _e12 = v_3;
    let _e13 = v_3;
    return (_e12 * _e13);
}

fn gauss(x: f32) -> f32 {
    var x_1: f32;

    x_1 = x;
    let _e12 = x_1;
    let _e14 = x_1;
    return exp((-(_e12) * _e14));
}

fn pHash(p: vec3<f32>) -> f32 {
    var p_1: vec3<f32>;

    p_1 = p;
    let _e12 = p_1;
    p_1 = fract((_e12 * vec3<f32>(0.1031f, 0.103f, 0.0973f)));
    let _e19 = p_1;
    let _e20 = p_1;
    let _e21 = p_1;
    p_1 = (_e19 + vec3(dot(_e20, (_e21.yzx + vec3(33.33f)))));
    let _e29 = p_1;
    let _e31 = p_1;
    let _e34 = p_1;
    return fract(((_e29.x + _e31.y) * _e34.z));
}

fn noise3_(p_2: vec3<f32>) -> f32 {
    var p_3: vec3<f32>;
    var i: vec3<f32>;
    var f: vec3<f32>;
    var a: vec3<f32> = vec3<f32>(1f, 0f, 0f);

    p_3 = p_2;
    let _e12 = p_3;
    i = floor(_e12);
    let _e15 = p_3;
    f = fract(_e15);
    let _e18 = f;
    let _e19 = f;
    let _e23 = f;
    f = ((_e18 * _e19) * (vec3(3f) - (2f * _e23)));
    let _e33 = i;
    let _e34 = pHash(_e33);
    let _e35 = i;
    let _e36 = a;
    let _e38 = pHash((_e35 + _e36));
    let _e39 = f;
    let _e42 = i;
    let _e43 = a;
    let _e46 = pHash((_e42 + _e43.yxz));
    let _e47 = i;
    let _e48 = a;
    let _e51 = pHash((_e47 + _e48.xxy));
    let _e52 = f;
    let _e55 = f;
    let _e58 = i;
    let _e59 = a;
    let _e62 = pHash((_e58 + _e59.yyx));
    let _e63 = i;
    let _e64 = a;
    let _e67 = pHash((_e63 + _e64.xyx));
    let _e68 = f;
    let _e71 = i;
    let _e72 = a;
    let _e75 = pHash((_e71 + _e72.yxx));
    let _e76 = i;
    let _e80 = pHash((_e76 + vec3(1f)));
    let _e81 = f;
    let _e84 = f;
    let _e87 = f;
    return mix(mix(mix(_e34, _e38, _e39.x), mix(_e46, _e51, _e52.x), _e55.y), mix(mix(_e62, _e67, _e68.x), mix(_e75, _e80, _e81.x), _e84.y), _e87.z);
}

fn fbm(p_4: vec3<f32>) -> f32 {
    var p_5: vec3<f32>;
    var w: f32 = 0.52f;
    var v_4: f32 = 0f;
    var i_1: i32 = 0i;

    p_5 = p_4;
    loop {
        let _e18 = i_1;
        if !((_e18 < 5i)) {
            break;
        }
        {
            let _e25 = v_4;
            let _e26 = w;
            let _e27 = p_5;
            let _e28 = noise3_(_e27);
            v_4 = (_e25 + (_e26 * _e28));
            let _e32 = p_5;
            p_5 = ((2.037f * _e32.yzx) + vec3(13.29f));
            let _e38 = w;
            w = (_e38 * 0.49f);
            let _e41 = i_1;
            let _e46 = global.u[8];
            if ((_e41 == 2i) && (_e46.y < 0.5f)) {
                break;
            }
        }
        continuing {
            let _e22 = i_1;
            i_1 = (_e22 + 1i);
        }
    }
    let _e51 = v_4;
    return _e51;
}

fn uvMap(n: vec3<f32>) -> vec2<f32> {
    var n_1: vec3<f32>;

    n_1 = n;
    let _e12 = n_1;
    let _e14 = n_1;
    let _e23 = n_1;
    return vec2<f32>(((atan2(_e12.y, (_e14.x + 0.000000001f)) / TAU) + 0.5f), (0.5f - (asin(clamp(_e23.z, -1f, 1f)) / PI)));
}

fn rotateZ(p_6: vec3<f32>, w_1: f32) -> vec3<f32> {
    var p_7: vec3<f32>;
    var w_2: f32;
    var c: f32;
    var s: f32;

    p_7 = p_6;
    w_2 = w_1;
    let _e14 = w_2;
    c = cos(_e14);
    let _e17 = w_2;
    s = sin(_e17);
    let _e20 = p_7;
    let _e22 = c;
    let _e24 = p_7;
    let _e26 = s;
    let _e29 = p_7;
    let _e31 = s;
    let _e33 = p_7;
    let _e35 = c;
    let _e38 = p_7;
    return vec3<f32>(((_e20.x * _e22) - (_e24.y * _e26)), ((_e29.x * _e31) + (_e33.y * _e35)), _e38.z);
}

fn cubeUV(p_8: vec3<f32>, lod: f32) -> vec2<f32> {
    var p_9: vec3<f32>;
    var lod_1: f32;
    var v_5: vec3<f32>;
    var tile: vec2<f32> = vec2<f32>(0f, 1f);
    var d: vec2<f32> = vec2(0f);
    var local: vec2<f32>;
    var local_1: f32;
    var local_2: f32;
    var limit: f32;

    p_9 = p_8;
    lod_1 = lod;
    let _e14 = p_9;
    let _e15 = p_9;
    let _e18 = p_9;
    let _e22 = p_9;
    v_5 = (_e14 / vec3(max(max(abs(_e15.x), abs(_e18.y)), abs(_e22.z))));
    let _e36 = v_5;
    if (abs(_e36.z) > 0.999999f) {
        {
            let _e41 = v_5;
            if (_e41.z > 0f) {
                local = vec2<f32>(2f, 0f);
            } else {
                local = vec2<f32>(0f, 2f);
            }
            let _e52 = local;
            tile = _e52;
            let _e53 = v_5;
            let _e55 = v_5;
            let _e58 = v_5;
            d = (vec2<f32>(_e53.y, _e55.x) * _e58.z);
        }
    } else {
        let _e61 = v_5;
        if (abs(_e61.x) > 0.999999f) {
            {
                let _e67 = v_5;
                if (_e67.x > 0f) {
                    local_1 = 2f;
                } else {
                    local_1 = 0f;
                }
                let _e74 = local_1;
                tile.x = _e74;
                let _e75 = v_5;
                let _e77 = v_5;
                let _e80 = v_5;
                d = vec2<f32>((_e75.y * _e77.x), -(_e80.z));
            }
        } else {
            {
                let _e85 = v_5;
                if (_e85.y > 0f) {
                    local_2 = 3f;
                } else {
                    local_2 = 1f;
                }
                let _e92 = local_2;
                tile.x = _e92;
                let _e93 = v_5;
                let _e96 = v_5;
                let _e99 = v_5;
                d = vec2<f32>((-(_e93.x) * _e96.y), -(_e99.z));
            }
        }
    }
    let _e105 = lod_1;
    let _e111 = global.u[7];
    limit = (0.5f - min(0.45f, ((exp2(_e105) * 3.3f) / max(_e111.x, 32f))));
    let _e119 = tile;
    let _e123 = d;
    let _e129 = limit;
    let _e132 = limit;
    return (((_e119 + vec2(0.5f)) + clamp((atan(_e123) * 0.63661975f), vec2(-(_e129)), vec2(_e132))) / vec2<f32>(4f, 3f));
}

fn sqrgb(rgb: vec3<f32>) -> vec3<f32> {
    var rgb_1: vec3<f32>;

    rgb_1 = rgb;
    let _e12 = rgb_1;
    let _e13 = rgb_1;
    return (_e12 * _e13);
}

fn local_3(p_10: vec3<f32>) -> vec3<f32> {
    var p_11: vec3<f32>;

    p_11 = p_10;
    let _e12 = p_11;
    let _e15 = global.u[9];
    let _e18 = p_11;
    let _e21 = global.u[10];
    let _e24 = p_11;
    let _e27 = global.u[11];
    return vec3<f32>(dot(_e12, _e15.xyz), dot(_e18, _e21.xyz), dot(_e24, _e27.xyz));
}

fn hitSphere(o: vec3<f32>, d_1: vec3<f32>, r: f32) -> vec2<f32> {
    var o_1: vec3<f32>;
    var d_2: vec3<f32>;
    var r_1: f32;
    var inv: f32;
    var m: f32;
    var q: vec3<f32>;
    var det: f32;
    var h: f32;

    o_1 = o;
    d_2 = d_1;
    r_1 = r;
    let _e17 = d_2;
    let _e18 = d_2;
    inv = (1f / dot(_e17, _e18));
    let _e22 = o_1;
    let _e23 = d_2;
    let _e26 = inv;
    m = (-(dot(_e22, _e23)) * _e26);
    let _e29 = o_1;
    let _e30 = d_2;
    q = cross(_e29, _e30);
    let _e33 = r_1;
    let _e34 = r_1;
    let _e36 = q;
    let _e37 = q;
    let _e39 = inv;
    det = ((_e33 * _e34) - (dot(_e36, _e37) * _e39));
    let _e43 = det;
    if (_e43 < 0f) {
        return vec2<f32>(100000000f, -1f);
    }
    let _e50 = det;
    let _e51 = inv;
    h = sqrt((_e50 * _e51));
    let _e55 = m;
    let _e56 = h;
    let _e58 = m;
    let _e59 = h;
    return vec2<f32>((_e55 - _e56), (_e58 + _e59));
}

fn terrain(n_2: vec3<f32>, lod_2: f32) -> f32 {
    var n_3: vec3<f32>;
    var lod_3: f32;
    var uv: vec2<f32>;

    n_3 = n_2;
    lod_3 = lod_2;
    let _e14 = n_3;
    let _e15 = uvMap(_e14);
    uv = _e15;
    let _e19 = global.u[8];
    let _e28 = global.u[7];
    if ((i32((_e19.x + 0.1f)) == 1i) && (_e28.z > 2f)) {
        let _e33 = uv;
        let _e34 = lod_3;
        let _e35 = textureSampleLevel(texSlot2_, sTex, _e33, _e34);
        return (_e35.x * 0.0010045519f);
    }
    let _e43 = global.u[8];
    let _e52 = global.u[7];
    if ((i32((_e43.x + 0.1f)) == 2i) && (_e52.y > 2f)) {
        let _e57 = uv;
        let _e58 = lod_3;
        let _e59 = textureSampleLevel(texSlot1_, sTex, _e57, _e58);
        return (((_e59.x * 20f) - 10f) / 1737.4f);
    }
    let _e69 = global.u[8];
    let _e78 = global.u[7];
    if ((i32((_e69.x + 0.1f)) == 3i) && (_e78.x > 2f)) {
        let _e83 = uv;
        let _e84 = lod_3;
        let _e85 = textureSampleLevel(texSlot0_, sTex, _e83, _e84);
        return (((_e85.x * 30f) - 8.5f) / 3389.5f);
    }
    return 0f;
}

fn craters(p_12: vec3<f32>) -> f32 {
    var p_13: vec3<f32>;
    var i_2: vec3<f32>;
    var seed: f32;
    var centre: vec3<f32>;
    var r_2: f32;

    p_13 = p_12;
    let _e12 = p_13;
    i_2 = floor(_e12);
    let _e15 = i_2;
    let _e16 = pHash(_e15);
    seed = _e16;
    let _e20 = seed;
    let _e21 = i_2;
    let _e25 = pHash((_e21 + vec3(11.7f)));
    let _e26 = i_2;
    let _e30 = pHash((_e26 + vec3(5.1f)));
    centre = (vec3(0.5f) + (0.24f * (vec3<f32>(_e20, _e25, _e30) - vec3(0.5f))));
    let _e39 = p_13;
    let _e41 = centre;
    let _e46 = seed;
    r_2 = (length((fract(_e39) - _e41)) / (0.13f + (0.15f * _e46)));
    let _e56 = r_2;
    let _e61 = r_2;
    let _e66 = gauss(((_e61 - 0.96f) * 10f));
    let _e71 = r_2;
    let _e73 = gauss((9f * _e71));
    let _e79 = r_2;
    return ((((-0.72f * (1f - smoothstep(0.15f, 0.92f, _e56))) + (0.33f * _e66)) + (0.17f * _e73)) * (1f - smoothstep(1.05f, 1.3f, _e79)));
}

fn roughHeight(n_4: vec3<f32>, lod_4: f32, w_3: f32) -> f32 {
    var n_5: vec3<f32>;
    var lod_5: f32;
    var w_4: f32;
    var h_1: f32;
    var p_14: vec3<f32>;
    var detail: f32;
    var ridge: f32;

    n_5 = n_4;
    lod_5 = lod_4;
    w_4 = w_3;
    let _e16 = n_5;
    let _e17 = lod_5;
    let _e18 = terrain(_e16, _e17);
    h_1 = _e18;
    let _e20 = n_5;
    let _e23 = global.u[14];
    p_14 = (_e20 + vec3(_e23.y));
    let _e31 = w_4;
    detail = smoothstep(0.00045f, 0.006f, max((0.006f - _e31), 0f));
    let _e39 = global.u[8];
    let _e48 = global.u[8];
    let _e58 = global.u[8];
    if (((i32((_e39.x + 0.1f)) == 1i) || (i32((_e48.x + 0.1f)) == 2i)) || (i32((_e58.x + 0.1f)) == 3i)) {
        {
            let _e66 = detail;
            if (_e66 > 0f) {
                let _e69 = h_1;
                let _e70 = detail;
                let _e71 = p_14;
                let _e74 = noise3_((_e71 * 660f));
                h_1 = (_e69 + ((_e70 * (_e74 - 0.5f)) * 0.000036f));
            }
            let _e83 = global.u[8];
            let _e90 = w_4;
            if ((i32((_e83.x + 0.1f)) == 2i) && (_e90 < 0.001f)) {
                let _e94 = h_1;
                let _e95 = p_14;
                let _e98 = craters((_e95 * 374f));
                h_1 = (_e94 + (_e98 * 0.00011f));
            }
        }
    } else {
        {
            let _e103 = p_14;
            let _e106 = noise3_((_e103 * 31f));
            ridge = (1f - abs(((_e106 * 2f) - 1f)));
            let _e115 = ridge;
            let _e118 = p_14;
            let _e121 = noise3_((_e118 * 88f));
            let _e125 = p_14;
            let _e128 = noise3_((_e125 * 277f));
            h_1 = (((0.0016f * _e115) + (0.00085f * _e121)) + (0.00026f * _e128));
            let _e133 = global.u[8];
            let _e142 = global.u[8];
            let _e152 = global.u[8];
            if (((i32((_e133.x + 0.1f)) != 17i) && (i32((_e142.x + 0.1f)) != 15i)) && (i32((_e152.x + 0.1f)) != 20i)) {
                {
                    let _e160 = h_1;
                    let _e162 = p_14;
                    let _e164 = craters((32f * _e162));
                    let _e168 = p_14;
                    let _e170 = craters((114f * _e168));
                    h_1 = (_e160 + ((_e164 * 0.0032f) + (_e170 * 0.0013f)));
                    let _e175 = detail;
                    if (_e175 > 0f) {
                        let _e178 = h_1;
                        let _e180 = p_14;
                        let _e182 = craters((361f * _e180));
                        let _e185 = detail;
                        h_1 = (_e178 + ((_e182 * 0.00048f) * _e185));
                    }
                }
            }
        }
    }
    let _e188 = h_1;
    return _e188;
}

fn microNormal(n_6: vec3<f32>, normal: vec3<f32>, lod_6: f32, w_5: f32) -> vec3<f32> {
    var n_7: vec3<f32>;
    var normal_1: vec3<f32>;
    var lod_7: f32;
    var w_6: f32;
    var local_4: vec3<f32>;
    var t: vec3<f32>;
    var b: vec3<f32>;
    var stepLen: f32;
    var h_2: f32;
    var grad: vec2<f32>;
    var local_5: f32;
    var local_6: f32;
    var local_7: f32;
    var scale: f32;

    n_7 = n_6;
    normal_1 = normal;
    lod_7 = lod_6;
    w_6 = w_5;
    let _e20 = global.u[8];
    let _e24 = w_6;
    if ((_e20.y < 0.12f) || (_e24 > 0.04f)) {
        let _e28 = normal_1;
        return _e28;
    }
    let _e29 = n_7;
    if (abs(_e29.z) > 0.9f) {
        local_4 = vec3<f32>(0f, 1f, 0f);
    } else {
        local_4 = vec3<f32>(0f, 0f, 1f);
    }
    let _e43 = local_4;
    let _e44 = n_7;
    t = normalize(cross(_e43, _e44));
    let _e48 = n_7;
    let _e49 = t;
    b = cross(_e48, _e49);
    let _e53 = w_6;
    stepLen = max(0.00016f, (_e53 * 0.61f));
    let _e58 = n_7;
    let _e59 = lod_7;
    let _e60 = w_6;
    let _e61 = roughHeight(_e58, _e59, _e60);
    h_2 = _e61;
    let _e63 = n_7;
    let _e64 = stepLen;
    let _e65 = t;
    let _e69 = lod_7;
    let _e70 = w_6;
    let _e71 = roughHeight(normalize((_e63 + (_e64 * _e65))), _e69, _e70);
    let _e72 = n_7;
    let _e73 = stepLen;
    let _e74 = b;
    let _e78 = lod_7;
    let _e79 = w_6;
    let _e80 = roughHeight(normalize((_e72 + (_e73 * _e74))), _e78, _e79);
    let _e82 = h_2;
    let _e85 = stepLen;
    grad = ((vec2<f32>(_e71, _e80) - vec2(_e82)) / vec2(_e85));
    let _e91 = global.u[8];
    if (i32((_e91.x + 0.1f)) == 1i) {
        local_7 = 1.7f;
    } else {
        let _e101 = global.u[8];
        if (i32((_e101.x + 0.1f)) == 2i) {
            local_6 = 1.65f;
        } else {
            let _e111 = global.u[8];
            if (i32((_e111.x + 0.1f)) == 3i) {
                local_5 = 1.5f;
            } else {
                local_5 = 0.85f;
            }
            let _e121 = local_5;
            local_6 = _e121;
        }
        let _e123 = local_6;
        local_7 = _e123;
    }
    let _e125 = local_7;
    scale = _e125;
    let _e127 = grad;
    grad = clamp(_e127, vec2(-0.73f), vec2(0.73f));
    let _e134 = normal_1;
    let _e135 = scale;
    let _e136 = grad;
    let _e138 = t;
    let _e140 = grad;
    let _e142 = b;
    let _e149 = w_6;
    let _e156 = global.u[8];
    return normalize((_e134 - (((_e135 * ((_e136.x * _e138) + (_e140.y * _e142))) * (1f - smoothstep(0.001f, 0.03f, _e149))) * min(1f, (_e156.y * 1.6f)))));
}

fn cloud(n_8: vec3<f32>, lod_8: f32) -> f32 {
    var n_9: vec3<f32>;
    var lod_9: f32;
    var wind: vec3<f32>;
    var layer: f32;
    var mist: f32;
    var v_6: f32;

    n_9 = n_8;
    lod_9 = lod_8;
    let _e14 = n_9;
    let _e18 = global.u[9];
    let _e20 = n_9;
    let _e30 = global.u[10];
    let _e33 = n_9;
    let _e40 = rotateZ(_e14, ((0.094f * sin((_e18.w + (_e20.z * 5f)))) + (0.16f * sin((_e30.w + (3f * _e33.z))))));
    wind = _e40;
    let _e42 = wind;
    let _e43 = uvMap(_e42);
    let _e45 = lod_9;
    let _e49 = textureSampleLevel(texSlot2_, sTex, _e43, max(0f, (_e45 - 0.25f)));
    layer = _e49.z;
    let _e52 = wind;
    let _e57 = global.u[9];
    let _e62 = global.u[9];
    let _e67 = global.u[10];
    let _e72 = fbm(((_e52 * 63f) + vec3<f32>(cos(_e57.w), sin(_e62.w), sin(_e67.w))));
    mist = _e72;
    let _e74 = layer;
    let _e77 = mist;
    let _e82 = mist;
    v_6 = ((_e74 * (0.73f + (0.47f * _e77))) + (0.14f * (_e82 - 0.36f)));
    let _e90 = v_6;
    return (smoothstep(0.1f, 0.89f, _e90) * 0.91f);
}

fn earthSurface(n_10: vec3<f32>, normal_2: vec3<f32>, N: vec3<f32>, dir: vec3<f32>, lod_10: f32, width: f32, vis: f32) -> vec3<f32> {
    var n_11: vec3<f32>;
    var normal_3: vec3<f32>;
    var N_1: vec3<f32>;
    var dir_1: vec3<f32>;
    var lod_11: f32;
    var width_1: f32;
    var vis_1: f32;
    var uv_1: vec2<f32>;
    var albedo: vec3<f32>;
    var field: vec3<f32>;
    var ocean: f32;
    var sun: f32;
    var mu: f32;
    var day: f32;
    var local_8: f32;
    var clouds: f32;
    var shadow: f32;
    var spec: f32;
    var fresnel: f32;
    var glint: f32;
    var night: f32;
    var lit: f32;
    var dayColor: vec3<f32>;
    var city: vec3<f32>;
    var cloudsRGB: vec3<f32>;
    var light: vec3<f32>;
    var pole: f32;
    var ribbon: f32;
    var curtains: f32;
    var aurora: vec3<f32>;

    n_11 = n_10;
    normal_3 = normal_2;
    N_1 = N;
    dir_1 = dir;
    lod_11 = lod_10;
    width_1 = width;
    vis_1 = vis;
    let _e24 = n_11;
    let _e25 = uvMap(_e24);
    uv_1 = _e25;
    let _e27 = uv_1;
    let _e28 = lod_11;
    let _e29 = textureSampleLevel(texSlot0_, sTex, _e27, _e28);
    albedo = _e29.xyz;
    let _e34 = global.u[7];
    if (_e34.y > 2f) {
        let _e38 = albedo;
        let _e39 = uv_1;
        let _e40 = lod_11;
        let _e41 = textureSampleLevel(texSlot1_, sTex, _e39, _e40);
        let _e45 = global.u[14];
        albedo = mix(_e38, _e41.xyz, vec3(_e45.x));
    }
    let _e49 = uv_1;
    let _e50 = lod_11;
    let _e51 = textureSampleLevel(texSlot2_, sTex, _e49, _e50);
    field = _e51.xyz;
    let _e56 = albedo;
    let _e58 = albedo;
    let _e64 = albedo;
    let _e66 = albedo;
    ocean = (smoothstep(0.028f, 0.155f, (_e56.z - _e58.x)) * smoothstep(0.01f, 0.11f, (_e64.z - _e66.y)));
    let _e72 = ocean;
    let _e76 = field;
    let _e83 = albedo;
    ocean = max(_e72, ((1f - smoothstep(0f, 0.015f, _e76.x)) * (1f - smoothstep(0f, 0.17f, _e83.x))));
    let _e89 = normal_3;
    let _e92 = global.u[12];
    sun = dot(_e89, _e92.xyz);
    let _e96 = normal_3;
    let _e97 = dir_1;
    let _e100 = sat(-(dot(_e96, _e97)));
    mu = _e100;
    let _e102 = N_1;
    let _e105 = global.u[12];
    let _e108 = sat(dot(_e102, _e105.xyz));
    day = _e108;
    let _e110 = albedo;
    let _e111 = sqrgb(_e110);
    albedo = _e111;
    let _e112 = albedo;
    let _e113 = albedo;
    let _e124 = ocean;
    albedo = mix(_e112, max((_e113 * vec3<f32>(0.18f, 0.42f, 0.53f)), vec3<f32>(0.002f, 0.016f, 0.042f)), vec3(_e124));
    let _e129 = global.u[7];
    if (_e129.z > 2f) {
        let _e133 = n_11;
        let _e134 = lod_11;
        let _e135 = cloud(_e133, _e134);
        local_8 = _e135;
    } else {
        local_8 = 0f;
    }
    let _e138 = local_8;
    clouds = _e138;
    let _e140 = clouds;
    shadow = _e140;
    let _e144 = global.u[7];
    let _e150 = global.u[8];
    let _e155 = sun;
    if (((_e144.z > 2f) && (_e150.w > 0.25f)) && (_e155 > 0f)) {
        let _e159 = n_11;
        let _e163 = global.u[12];
        let _e167 = sun;
        let _e173 = lod_11;
        let _e176 = cloud(normalize((_e159 + ((0.0021f * _e163.xyz) / vec3(max(0.12f, _e167))))), (_e173 + 0.65f));
        shadow = _e176;
    }
    let _e177 = dir_1;
    let _e178 = normal_3;
    let _e182 = global.u[12];
    spec = max(dot(reflect(_e177, _e178), _e182.xyz), 0f);
    let _e191 = mu;
    fresnel = (0.026f + (0.974f * pow((1f - _e191), 5f)));
    let _e198 = fresnel;
    let _e200 = spec;
    let _e205 = spec;
    glint = (_e198 * ((6f * pow(_e200, 94f)) + (55f * pow(_e205, 815f))));
    let _e216 = sun;
    night = (1f - smoothstep(-0.19f, 0.04f, _e216));
    let _e222 = shadow;
    lit = (1f - (0.78f * _e222));
    let _e226 = albedo;
    let _e227 = day;
    let _e228 = lit;
    let _e231 = sun;
    let _e234 = sat((_e231 + 0.45f));
    dayColor = (_e226 * ((_e227 * _e228) + (0.026f * _e234)));
    let _e239 = dayColor;
    let _e240 = ocean;
    let _e241 = glint;
    let _e248 = lit;
    let _e250 = sun;
    let _e255 = sat(((_e250 + 0.02f) * 7f));
    dayColor = (_e239 + ((((_e240 * _e241) * vec3<f32>(1f, 0.89f, 0.76f)) * _e248) * _e255));
    let _e262 = night;
    let _e266 = field;
    let _e276 = global.u[14];
    city = (((vec3<f32>(1f, 0.56f, 0.225f) * _e262) * pow(smoothstep(0.025f, 0.96f, _e266.y), 1.25f)) * (0.43f + (0.12f * _e276.z)));
    let _e287 = sun;
    let _e290 = sat((_e287 + 0.025f));
    let _e293 = sun;
    let _e296 = sat((_e293 + 0.4f));
    cloudsRGB = (vec3<f32>(0.96f, 0.977f, 1f) * ((0.92f * _e290) + (0.011f * _e296)));
    let _e301 = dayColor;
    let _e302 = cloudsRGB;
    let _e303 = clouds;
    light = mix(_e301, _e302, vec3(_e303));
    let _e307 = light;
    let _e316 = sun;
    light = (_e307 * mix(vec3<f32>(1f, 0.43f, 0.16f), vec3(1f), vec3(smoothstep(0f, 0.31f, _e316))));
    let _e321 = n_11;
    pole = abs(dot(_e321, normalize(vec3<f32>(0.067f, -0.147f, 0.987f))));
    let _e331 = pole;
    let _e337 = global.u[10];
    let _e339 = uv_1;
    let _e349 = n_11;
    let _e352 = noise3_((_e349 * 26f));
    let _e359 = gauss(((((_e331 - 0.934f) - (0.009f * sin((_e337.w + ((_e339.x * TAU) * 8f))))) - (0.015f * (_e352 - 0.5f))) / 0.008f));
    ribbon = _e359;
    let _e361 = n_11;
    let _e368 = global.u[11];
    let _e373 = fbm(((_e361 * 135f) + vec3<f32>(0f, 0f, cos(_e368.w))));
    curtains = _e373;
    let _e379 = ribbon;
    let _e381 = curtains;
    let _e383 = night;
    let _e387 = n_11;
    let _e392 = global.u[11];
    let _e397 = noise3_(((_e387 * 8f) + vec3(sin(_e392.w))));
    aurora = ((((vec3<f32>(0.015f, 0.129f, 0.068f) * _e379) * _e381) * _e383) * smoothstep(0.22f, 0.74f, _e397));
    let _e401 = light;
    let _e404 = global.u[12];
    let _e407 = vis_1;
    let _e409 = city;
    let _e411 = clouds;
    let _e417 = aurora;
    return ((((_e401 * _e404.w) * _e407) + (_e409 * (1f - (_e411 * 0.82f)))) + _e417);
}

fn surface(n_12: vec3<f32>, normal_4: vec3<f32>, dir_2: vec3<f32>, lod_12: f32, width_2: f32, vis_2: f32) -> vec3<f32> {
    var n_13: vec3<f32>;
    var normal_5: vec3<f32>;
    var dir_3: vec3<f32>;
    var lod_13: f32;
    var width_3: f32;
    var vis_3: f32;
    var N_2: vec3<f32>;
    var uv_2: vec2<f32>;
    var p_15: vec3<f32>;
    var strata: f32;
    var grains: f32;
    var cracks: f32;
    var glow: vec3<f32> = vec3(0f);
    var color: vec3<f32>;
    var local_9: vec2<f32>;
    var h_3: f32;
    var cap: f32;
    var sands: f32;
    var lava: f32;
    var local_10: f32;
    var local_11: f32;
    var land: f32;
    var local_12: vec3<f32>;
    var day_1: f32;
    var mu_1: f32;
    var sun_1: f32;
    var shadow_1: f32;
    var h_4: f32;
    var j: i32 = 1i;
    var ds: f32;
    var delta: f32;
    var local_13: f32;
    var diffuse: f32;

    n_13 = n_12;
    normal_5 = normal_4;
    dir_3 = dir_2;
    lod_13 = lod_12;
    width_3 = width_2;
    vis_3 = vis_2;
    let _e22 = n_13;
    let _e23 = normal_5;
    let _e24 = lod_13;
    let _e25 = width_3;
    let _e26 = microNormal(_e22, _e23, _e24, _e25);
    N_2 = _e26;
    let _e30 = global.u[8];
    let _e39 = global.u[7];
    if ((i32((_e30.x + 0.1f)) == 1i) && (_e39.x > 2f)) {
        let _e44 = n_13;
        let _e45 = normal_5;
        let _e46 = N_2;
        let _e47 = dir_3;
        let _e48 = lod_13;
        let _e49 = width_3;
        let _e50 = vis_3;
        let _e51 = earthSurface(_e44, _e45, _e46, _e47, _e48, _e49, _e50);
        return _e51;
    }
    let _e52 = n_13;
    let _e53 = uvMap(_e52);
    uv_2 = _e53;
    let _e55 = n_13;
    let _e58 = global.u[14];
    p_15 = (_e55 + vec3(_e58.y));
    let _e64 = p_15;
    let _e66 = fbm((6f * _e64));
    strata = _e66;
    let _e68 = p_15;
    let _e71 = noise3_((_e68 * 248f));
    grains = _e71;
    let _e74 = p_15;
    let _e76 = fbm((27f * _e74));
    cracks = abs((_e76 - 0.47f));
    let _e92 = strata;
    color = mix(vec3<f32>(0.081f, 0.067f, 0.059f), vec3<f32>(0.31f, 0.259f, 0.214f), vec3(_e92));
    let _e98 = global.u[7];
    let _e104 = global.u[8];
    if ((_e98.x > 2f) && (i32((_e104.x + 0.1f)) != 3i)) {
        {
            let _e114 = global.u[8];
            if (i32((_e114.x + 0.1f)) == 4i) {
                let _e121 = n_13;
                let _e122 = lod_13;
                let _e123 = cubeUV(_e121, _e122);
                local_9 = _e123;
            } else {
                let _e124 = uv_2;
                local_9 = _e124;
            }
            let _e126 = local_9;
            let _e127 = lod_13;
            let _e128 = textureSampleLevel(texSlot0_, sTex, _e126, _e127);
            let _e130 = sqrgb(_e128.xyz);
            color = _e130;
            let _e133 = global.u[8];
            if (i32((_e133.x + 0.1f)) == 2i) {
                let _e140 = color;
                color = (_e140 * 0.77f);
            }
        }
    }
    let _e145 = global.u[8];
    let _e154 = global.u[8];
    if ((i32((_e145.x + 0.1f)) == 3i) || (i32((_e154.x + 0.1f)) == 16i)) {
        {
            let _e162 = n_13;
            let _e163 = lod_13;
            let _e164 = terrain(_e162, _e163);
            h_3 = _e164;
            let _e168 = n_13;
            let _e171 = n_13;
            let _e177 = global.u[15];
            let _e183 = strata;
            cap = smoothstep(0.964f, 0.99f, ((abs(_e168.z) + ((_e171.z * 0.023f) * cos(_e177.z))) + (0.036f * (_e183 - 0.47f))));
            let _e193 = h_3;
            let _e195 = strata;
            sands = smoothstep(-0.0012f, 0.0014f, (_e193 + (0.0009f * (_e195 - 0.52f))));
            let _e212 = sands;
            color = mix(vec3<f32>(0.19f, 0.064f, 0.03f), vec3<f32>(0.56f, 0.244f, 0.092f), vec3((0.24f + (0.61f * _e212))));
            let _e217 = color;
            let _e219 = strata;
            let _e222 = grains;
            color = (_e217 * (0.47f + (_e219 * (1f + (0.14f * _e222)))));
            let _e228 = color;
            let _e233 = cap;
            color = mix(_e228, vec3<f32>(0.79f, 0.81f, 0.82f), vec3(_e233));
        }
    } else {
        let _e238 = global.u[8];
        let _e247 = global.u[8];
        if ((i32((_e238.x + 0.1f)) == 15i) || (i32((_e247.x + 0.1f)) == 11i)) {
            {
                let _e258 = cracks;
                lava = (1f - smoothstep(0.002f, 0.016f, _e258));
                let _e262 = lava;
                let _e265 = global.u[8];
                if (i32((_e265.x + 0.1f)) == 11i) {
                    local_10 = 0.68f;
                } else {
                    local_10 = 0.49f;
                }
                let _e275 = local_10;
                let _e277 = strata;
                let _e281 = global.u[11];
                let _e284 = strata;
                lava = (_e262 * smoothstep(_e275, 0.79f, (_e277 + (0.052f * sin((_e281.w + (6f * _e284)))))));
                let _e296 = lava;
                glow = (vec3<f32>(3.2f, 0.56f, 0.052f) * _e296);
                let _e300 = global.u[8];
                if (i32((_e300.x + 0.1f)) == 15i) {
                    let _e307 = color;
                    color = (_e307 * 0.38f);
                }
            }
        } else {
            let _e312 = global.u[8];
            if (i32((_e312.x + 0.1f)) == 12i) {
                {
                    let _e324 = strata;
                    color = (vec3<f32>(0.061f, 0.053f, 0.049f) * (0.59f + _e324));
                }
            } else {
                let _e329 = global.u[8];
                let _e338 = global.u[7];
                if ((i32((_e329.x + 0.1f)) == 18i) && !((_e338.x > 2f))) {
                    {
                        let _e349 = strata;
                        color = (vec3<f32>(0.63f, 0.7f, 0.79f) * (0.46f + _e349));
                    }
                } else {
                    let _e354 = global.u[8];
                    let _e363 = global.u[8];
                    let _e373 = global.u[8];
                    if (((i32((_e354.x + 0.1f)) == 17i) || (i32((_e363.x + 0.1f)) == 20i)) || (i32((_e373.x + 0.1f)) == 1i)) {
                        {
                            let _e383 = global.u[8];
                            if (i32((_e383.x + 0.1f)) == 17i) {
                                local_11 = 0f;
                            } else {
                                let _e393 = strata;
                                local_11 = smoothstep(0.54f, 0.56f, _e393);
                            }
                            let _e396 = local_11;
                            land = _e396;
                            let _e406 = land;
                            color = mix(vec3<f32>(0.008f, 0.04f, 0.095f), vec3<f32>(0.115f, 0.188f, 0.056f), vec3(_e406));
                            let _e409 = color;
                            let _e410 = dir_3;
                            let _e411 = normal_5;
                            let _e415 = global.u[12];
                            let _e418 = sat(dot(reflect(_e410, _e411), _e415.xyz));
                            if (_e418 > 0f) {
                                let _e422 = dir_3;
                                let _e423 = normal_5;
                                let _e427 = global.u[12];
                                let _e430 = sat(dot(reflect(_e422, _e423), _e427.xyz));
                                let _e435 = land;
                                local_12 = vec3(((0.68f * pow(_e430, 93f)) * (1f - _e435)));
                            } else {
                                local_12 = vec3(0f);
                            }
                            let _e442 = local_12;
                            color = (_e409 + _e442);
                            let _e444 = color;
                            let _e449 = n_13;
                            let _e455 = global.u[10];
                            let _e461 = fbm(((_e449 * 18f) + vec3((0.03f * sin(_e455.w)))));
                            color = mix(_e444, vec3(0.75f), vec3(smoothstep(0.61f, 0.86f, _e461)));
                        }
                    }
                }
            }
        }
    }
    let _e466 = N_2;
    let _e469 = global.u[12];
    day_1 = max(0f, dot(_e466, _e469.xyz));
    let _e475 = dir_3;
    let _e476 = N_2;
    mu_1 = max(0f, -(dot(_e475, _e476)));
    let _e481 = normal_5;
    let _e484 = global.u[12];
    sun_1 = dot(_e481, _e484.xyz);
    let _e491 = sun_1;
    shadow_1 = smoothstep(-0.06f, 0.08f, _e491);
    let _e496 = global.u[8];
    let _e500 = sun_1;
    let _e504 = sun_1;
    let _e510 = global.u[8];
    if ((((_e496.w > 0.48f) && (_e500 > 0f)) && (_e504 < 0.4f)) && (i32((_e510.x + 0.1f)) <= 3i)) {
        {
            let _e518 = n_13;
            let _e519 = lod_13;
            let _e520 = terrain(_e518, _e519);
            h_4 = _e520;
            loop {
                let _e524 = j;
                if !((_e524 <= 4i)) {
                    break;
                }
                {
                    let _e531 = width_3;
                    let _e536 = j;
                    ds = ((max(_e531, 0.001f) * 2f) * f32(_e536));
                    let _e540 = n_13;
                    let _e543 = global.u[12];
                    let _e545 = ds;
                    let _e549 = lod_13;
                    let _e550 = terrain(normalize((_e540 + (_e543.xyz * _e545))), _e549);
                    let _e551 = h_4;
                    let _e553 = ds;
                    let _e554 = sun_1;
                    let _e555 = ds;
                    delta = ((_e550 - _e551) - (_e553 * (_e554 + (_e555 * 0.5f))));
                    let _e562 = shadow_1;
                    let _e566 = ds;
                    let _e569 = delta;
                    shadow_1 = (_e562 * (1f - (0.78f * smoothstep(0f, (_e566 * 0.05f), _e569))));
                }
                continuing {
                    let _e528 = j;
                    j = (_e528 + 1i);
                }
            }
        }
    }
    let _e574 = day_1;
    let _e575 = day_1;
    let _e577 = day_1;
    let _e578 = mu_1;
    let _e586 = global.u[8];
    let _e595 = global.u[8];
    if ((i32((_e586.x + 0.1f)) == 2i) || (i32((_e595.x + 0.1f)) == 4i)) {
        local_13 = 0.74f;
    } else {
        local_13 = 0.33f;
    }
    let _e606 = local_13;
    diffuse = mix(_e574, ((_e575 / max(0.001f, (_e577 + _e578))) * 1.38f), _e606);
    let _e609 = color;
    let _e612 = grains;
    color = (_e609 * mix(0.9f, 1.11f, _e612));
    let _e615 = color;
    let _e621 = cracks;
    let _e627 = global.u[8];
    color = (_e615 * (1f - ((0.12f * (1f - smoothstep(0.004f, 0.045f, _e621))) * _e627.y)));
    let _e632 = color;
    let _e635 = global.u[12];
    let _e638 = diffuse;
    let _e639 = shadow_1;
    let _e641 = vis_3;
    let _e646 = global.u[14];
    let _e651 = glow;
    return (((_e632 * _e635.w) * (((_e638 * _e639) * _e641) + (0.0035f * _e646.z))) + _e651);
}

fn weather(n_14: vec3<f32>, normal_6: vec3<f32>, dir_4: vec3<f32>, lod_14: f32, vis_4: f32) -> vec3<f32> {
    var n_15: vec3<f32>;
    var normal_7: vec3<f32>;
    var dir_5: vec3<f32>;
    var lod_15: f32;
    var vis_5: f32;
    var lat: f32;
    var lon: f32;
    var local_14: f32;
    var local_15: f32;
    var freq: f32;
    var speed: f32;
    var q_1: vec3<f32>;
    var turbulent: f32;
    var band: f32;
    var cloudNormal: vec3<f32>;
    var local_16: vec2<f32>;
    var img: vec3<f32>;
    var base: vec3<f32> = vec3<f32>(0.83f, 0.71f, 0.56f);
    var stripes: f32;
    var local_17: f32;
    var local_18: f32;
    var detail_1: f32;
    var lonStorm: f32;
    var delta_1: vec2<f32>;
    var r_3: f32;
    var theta: f32;
    var swirls: f32;
    var w_7: f32;
    var spot: vec3<f32>;
    var hexagon: f32;
    var cloud_1: f32;
    var local_19: f32;
    var sun_2: f32;
    var mu_2: f32;
    var forward: f32;
    var depth: f32;
    var c_1: vec3<f32>;

    n_15 = n_14;
    normal_7 = normal_6;
    dir_5 = dir_4;
    lod_15 = lod_14;
    vis_5 = vis_4;
    let _e20 = n_15;
    lat = asin(clamp(_e20.z, -1f, 1f));
    let _e28 = n_15;
    let _e30 = n_15;
    lon = atan2(_e28.y, (_e30.x + 0.00000001f));
    let _e38 = global.u[8];
    if (i32((_e38.x + 0.1f)) == 6i) {
        local_15 = 35f;
    } else {
        let _e48 = global.u[8];
        if (i32((_e48.x + 0.1f)) == 7i) {
            local_14 = 56f;
        } else {
            local_14 = 24f;
        }
        let _e58 = local_14;
        local_15 = _e58;
    }
    let _e60 = local_15;
    freq = _e60;
    let _e64 = lat;
    let _e68 = global.u[10];
    let _e74 = freq;
    let _e75 = lat;
    let _e79 = global.u[9];
    let _e85 = lat;
    speed = (((0.04f * sin(((8f * _e64) + _e68.w))) + (0.021f * cos(((_e74 * _e75) + _e79.w)))) * cos(_e85));
    let _e91 = global.u[8];
    let _e100 = global.u[8];
    if ((i32((_e91.x + 0.1f)) == 5i) || (i32((_e100.x + 0.1f)) == 10i)) {
        let _e108 = speed;
        let _e111 = global.u[9];
        speed = (_e108 + -(_e111.w));
    }
    let _e115 = n_15;
    let _e116 = speed;
    let _e117 = rotateZ(_e115, _e116);
    q_1 = _e117;
    let _e119 = q_1;
    let _e127 = global.u[9];
    let _e132 = global.u[9];
    let _e137 = global.u[10];
    let _e142 = fbm(((_e119 * vec3<f32>(12f, 12f, 31f)) + vec3<f32>(sin(_e127.w), cos(_e132.w), cos(_e137.w))));
    turbulent = _e142;
    let _e144 = lat;
    let _e146 = turbulent;
    band = (_e144 + (0.017f * (_e146 - 0.5f)));
    let _e152 = q_1;
    let _e155 = turbulent;
    cloudNormal = normalize((_e152 + vec3<f32>(0f, 0f, ((_e155 - 0.5f) * 0.012f))));
    let _e166 = global.u[8];
    let _e175 = global.u[8];
    if ((i32((_e166.x + 0.1f)) == 6i) || (i32((_e175.x + 0.1f)) == 7i)) {
        let _e183 = cloudNormal;
        let _e184 = lod_15;
        let _e185 = cubeUV(_e183, _e184);
        local_16 = _e185;
    } else {
        let _e186 = cloudNormal;
        let _e187 = uvMap(_e186);
        local_16 = _e187;
    }
    let _e189 = local_16;
    let _e190 = lod_15;
    let _e191 = textureSampleLevel(texSlot0_, sTex, _e189, _e190);
    img = _e191.xyz;
    let _e201 = band;
    let _e202 = freq;
    let _e206 = band;
    stripes = (0.5f + (0.5f * sin(((_e201 * _e202) + (0.72f * sin((24f * _e206)))))));
    let _e217 = global.u[8];
    let _e226 = global.u[8];
    if ((i32((_e217.x + 0.1f)) == 8i) || (i32((_e226.x + 0.1f)) == 14i)) {
        base = vec3<f32>(0.57f, 0.806f, 0.84f);
    }
    let _e240 = global.u[8];
    if (i32((_e240.x + 0.1f)) == 9i) {
        base = vec3<f32>(0.394f, 0.613f, 0.888f);
    }
    let _e253 = global.u[8];
    if (i32((_e253.x + 0.1f)) == 10i) {
        base = vec3<f32>(0.82f, 0.584f, 0.228f);
    }
    let _e266 = global.u[8];
    if (i32((_e266.x + 0.1f)) == 5i) {
        base = vec3<f32>(0.94f, 0.807f, 0.6f);
    }
    let _e279 = global.u[7];
    if (_e279.x > 2f) {
        let _e283 = base;
        let _e284 = img;
        let _e287 = global.u[8];
        if (i32((_e287.x + 0.1f)) == 10i) {
            local_18 = 0.41f;
        } else {
            let _e297 = global.u[8];
            if (i32((_e297.x + 0.1f)) == 5i) {
                local_17 = 0.84f;
            } else {
                local_17 = 0.88f;
            }
            let _e307 = local_17;
            local_18 = _e307;
        }
        let _e309 = local_18;
        base = mix(_e283, _e284, vec3(_e309));
    }
    let _e312 = q_1;
    let _e319 = turbulent;
    let _e323 = fbm(((_e312 * vec3<f32>(49f, 49f, 148f)) + vec3((4f * _e319))));
    detail_1 = _e323;
    let _e327 = global.u[8];
    let _e336 = global.u[8];
    if ((i32((_e327.x + 0.1f)) == 6i) || (i32((_e336.x + 0.1f)) == 13i)) {
        {
            let _e344 = lon;
            let _e350 = global.u[10];
            lonStorm = ((_e344 + 2.982f) + (0.07f * sin(_e350.w)));
            let _e356 = lonStorm;
            let _e358 = lonStorm;
            let _e363 = lat;
            delta_1 = vec2<f32>((atan2(sin(_e356), cos(_e358)) / 0.151f), ((_e363 + 0.369f) / 0.079f));
            let _e370 = delta_1;
            r_3 = length(_e370);
            let _e373 = delta_1;
            let _e375 = delta_1;
            let _e381 = r_3;
            let _e388 = global.u[9];
            theta = ((atan2(_e373.y, (_e375.x + 0.000001f)) + (6f * exp(-(_e381)))) - _e388.w);
            let _e392 = r_3;
            let _e395 = theta;
            let _e397 = theta;
            let _e400 = fbm(vec3<f32>((_e392 * 5f), cos(_e395), sin(_e397)));
            swirls = _e400;
            let _e402 = r_3;
            let _e404 = swirls;
            w_7 = (_e402 + (0.14f * (_e404 - 0.5f)));
            let _e418 = swirls;
            spot = mix(vec3<f32>(0.64f, 0.287f, 0.119f), vec3<f32>(0.97f, 0.64f, 0.37f), vec3(_e418));
            let _e422 = spot;
            let _e424 = w_7;
            let _e428 = swirls;
            spot = (_e422 + vec3((0.07f * sin(((_e424 * 20f) + (3f * _e428))))));
            let _e435 = base;
            let _e436 = spot;
            let _e441 = w_7;
            base = mix(_e435, _e436, vec3((0.8f * (1f - smoothstep(0.72f, 1.15f, _e441)))));
            let _e447 = base;
            let _e449 = w_7;
            let _e454 = gauss(((_e449 - 1.11f) * 8f));
            base = (_e447 + vec3((0.113f * _e454)));
            let _e458 = base;
            let _e461 = stripes;
            let _e467 = turbulent;
            let _e473 = detail_1;
            base = (_e458 * (((1f + (0.11f * (_e461 - 0.5f))) + (0.22f * (_e467 - 0.5f))) + (0.15f * (_e473 - 0.5f))));
        }
    } else {
        let _e481 = global.u[8];
        if (i32((_e481.x + 0.1f)) == 7i) {
            {
                let _e491 = lon;
                hexagon = (0.963f + (0.004f * cos((6f * _e491))));
                let _e497 = base;
                let _e500 = stripes;
                let _e506 = detail_1;
                let _e512 = hexagon;
                let _e515 = hexagon;
                let _e518 = n_15;
                base = (_e497 * (((1f + (0.065f * (_e500 - 0.5f))) + (0.074f * (_e506 - 0.5f))) - (0.24f * smoothstep((_e512 - 0.008f), (_e515 + 0.01f), _e518.z))));
            }
        } else {
            let _e526 = global.u[8];
            let _e535 = global.u[8];
            let _e545 = global.u[8];
            if (((i32((_e526.x + 0.1f)) == 9i) || (i32((_e535.x + 0.1f)) == 8i)) || (i32((_e545.x + 0.1f)) == 14i)) {
                {
                    let _e555 = turbulent;
                    let _e557 = stripes;
                    cloud_1 = smoothstep(0.66f, 0.88f, (_e555 + (0.23f * _e557)));
                    let _e562 = base;
                    let _e567 = cloud_1;
                    let _e570 = global.u[8];
                    if (i32((_e570.x + 0.1f)) == 8i) {
                        local_19 = 0.12f;
                    } else {
                        local_19 = 0.35f;
                    }
                    let _e580 = local_19;
                    base = mix(_e562, vec3<f32>(0.929f, 0.975f, 1f), vec3((_e567 * _e580)));
                    let _e584 = base;
                    let _e587 = stripes;
                    base = (_e584 * (0.98f + (0.04f * _e587)));
                }
            } else {
                let _e591 = base;
                let _e594 = turbulent;
                base = (_e591 * (0.84f + (0.28f * _e594)));
            }
        }
    }
    let _e598 = normal_7;
    let _e601 = global.u[12];
    let _e604 = sat(dot(_e598, _e601.xyz));
    sun_2 = _e604;
    let _e606 = normal_7;
    let _e607 = dir_5;
    let _e610 = sat(-(dot(_e606, _e607)));
    mu_2 = _e610;
    let _e612 = dir_5;
    let _e615 = global.u[12];
    let _e618 = sat(dot(_e612, _e615.xyz));
    forward = pow(_e618, 6f);
    let _e624 = detail_1;
    let _e630 = sun_2;
    depth = (1f + ((0.22f * (_e624 - 0.5f)) * smoothstep(0f, 0.4f, _e630)));
    let _e635 = base;
    let _e636 = sqrgb(_e635);
    let _e637 = depth;
    let _e639 = sun_2;
    let _e643 = mu_2;
    let _e647 = forward;
    c_1 = (((_e636 * _e637) * _e639) * ((0.68f + (0.21f * _e643)) + (0.08f * _e647)));
    let _e654 = global.u[12];
    let _e656 = c_1;
    let _e657 = vis_5;
    let _e662 = global.u[14];
    let _e665 = base;
    let _e666 = sqrgb(_e665);
    return (_e654.w * ((_e656 * _e657) + ((0.002f * _e662.z) * _e666)));
}

fn eclipse(p_16: vec3<f32>) -> f32 {
    var p_17: vec3<f32>;
    var light_1: f32 = 1f;
    var i_3: i32 = 0i;
    var block: vec4<f32>;
    var delta_2: vec3<f32>;
    var t_1: f32;
    var radius: f32;
    var b_1: f32;
    var d_3: f32;
    var cs: f32;
    var cb: f32;

    p_17 = p_16;
    loop {
        let _e16 = i_3;
        if !((_e16 < 15i)) {
            break;
        }
        {
            let _e23 = i_3;
            let _e27 = global.u[16];
            if (f32(_e23) >= _e27.x) {
                break;
            }
            let _e31 = i_3;
            let _e34 = global.u[(17i + _e31)];
            block = _e34;
            let _e36 = block;
            let _e38 = p_17;
            delta_2 = (_e36.xyz - _e38);
            let _e41 = delta_2;
            let _e44 = global.u[12];
            t_1 = dot(_e41, _e44.xyz);
            let _e48 = t_1;
            if (_e48 <= 0f) {
                continue;
            }
            let _e51 = t_1;
            let _e54 = global.u[16];
            radius = max((_e51 * _e54.y), 0.0000001f);
            let _e60 = block;
            let _e62 = radius;
            b_1 = (_e60.w / _e62);
            let _e65 = delta_2;
            let _e68 = global.u[12];
            let _e72 = radius;
            d_3 = (length(cross(_e65, _e68.xyz)) / _e72);
            let _e75 = d_3;
            let _e77 = b_1;
            if (_e75 >= (1f + _e77)) {
                continue;
            }
            let _e80 = d_3;
            let _e82 = b_1;
            if (_e80 <= abs((1f - _e82))) {
                let _e86 = light_1;
                let _e89 = b_1;
                let _e90 = b_1;
                light_1 = (_e86 * (1f - min(1f, (_e89 * _e90))));
            } else {
                {
                    let _e96 = d_3;
                    let _e97 = d_3;
                    let _e100 = b_1;
                    let _e101 = b_1;
                    let _e105 = d_3;
                    cs = clamp((((1f + (_e96 * _e97)) - (_e100 * _e101)) / (2f * _e105)), -1f, 1f);
                    let _e113 = d_3;
                    let _e114 = d_3;
                    let _e116 = b_1;
                    let _e117 = b_1;
                    let _e123 = d_3;
                    let _e125 = b_1;
                    cb = clamp(((((_e113 * _e114) + (_e116 * _e117)) - 1f) / ((2f * _e123) * _e125)), -1f, 1f);
                    let _e133 = light_1;
                    let _e135 = cs;
                    let _e137 = b_1;
                    let _e138 = b_1;
                    let _e140 = cb;
                    let _e144 = d_3;
                    let _e147 = cs;
                    let _e148 = cs;
                    let _e157 = sat((1f - (((acos(_e135) + ((_e137 * _e138) * acos(_e140))) - (_e144 * sqrt(max(0f, (1f - (_e147 * _e148)))))) / PI)));
                    light_1 = (_e133 * _e157);
                }
            }
        }
        continuing {
            let _e20 = i_3;
            i_3 = (_e20 + 1i);
        }
    }
    let _e159 = light_1;
    return _e159;
}

fn rangeMask(r_4: f32, inner: f32, outer: f32, width_4: f32) -> f32 {
    var r_5: f32;
    var inner_1: f32;
    var outer_1: f32;
    var width_5: f32;

    r_5 = r_4;
    inner_1 = inner;
    outer_1 = outer;
    width_5 = width_4;
    let _e18 = inner_1;
    let _e19 = width_5;
    let _e21 = inner_1;
    let _e22 = width_5;
    let _e24 = r_5;
    let _e27 = outer_1;
    let _e28 = width_5;
    let _e30 = outer_1;
    let _e31 = width_5;
    let _e33 = r_5;
    return (smoothstep((_e18 - _e19), (_e21 + _e22), _e24) * (1f - smoothstep((_e27 - _e28), (_e30 + _e31), _e33)));
}

fn ringDepth(r_6: f32, width_6: f32) -> f32 {
    var r_7: f32;
    var width_7: f32;
    var w_8: f32;
    var rr: f32;
    var x_2: f32;
    var m_1: f32;
    var mainC: f32;
    var mainB: f32;
    var mainA: f32;
    var dust: f32;
    var fine: f32;
    var tau: f32;

    r_7 = r_6;
    width_7 = width_6;
    let _e14 = width_7;
    w_8 = max(_e14, 0.00005f);
    let _e18 = r_7;
    let _e21 = global.u[13];
    rr = (_e18 * _e21.w);
    let _e27 = global.u[8];
    if (i32((_e27.x + 0.1f)) == 8i) {
        {
            let _e35 = rr;
            let _e38 = w_8;
            let _e41 = global.u[13];
            let _e44 = rangeMask(_e35, 51090f, 51190f, (_e38 * _e41.w));
            let _e47 = rr;
            let _e50 = w_8;
            let _e53 = global.u[13];
            let _e56 = rangeMask(_e47, 48300f, 48360f, (_e50 * _e53.w));
            let _e60 = rr;
            let _e63 = w_8;
            let _e66 = global.u[13];
            let _e69 = rangeMask(_e60, 45650f, 45700f, (_e63 * _e66.w));
            return (((0.58f * _e44) + (0.38f * _e56)) + (0.18f * _e69));
        }
    }
    let _e74 = global.u[8];
    if (i32((_e74.x + 0.1f)) == 9i) {
        let _e82 = rr;
        let _e85 = w_8;
        let _e88 = global.u[13];
        let _e91 = rangeMask(_e82, 62870f, 63000f, (_e85 * _e88.w));
        let _e94 = rr;
        let _e97 = w_8;
        let _e100 = global.u[13];
        let _e103 = rangeMask(_e94, 53000f, 57200f, (_e97 * _e100.w));
        return ((0.048f * _e91) + (0.009f * _e103));
    }
    let _e108 = global.u[8];
    if (i32((_e108.x + 0.1f)) == 6i) {
        let _e116 = rr;
        let _e119 = w_8;
        let _e122 = global.u[13];
        let _e125 = rangeMask(_e116, 122500f, 129000f, (_e119 * _e122.w));
        return (0.000009f * _e125);
    }
    let _e129 = global.u[8];
    if (i32((_e129.x + 0.1f)) == 19i) {
        let _e137 = rr;
        let _e140 = w_8;
        let _e143 = global.u[13];
        let _e146 = rangeMask(_e137, 2252f, 2322f, (_e140 * _e143.w));
        return (0.37f * _e146);
    }
    let _e150 = global.u[8];
    if (i32((_e150.x + 0.1f)) != 7i) {
        return 0f;
    }
    let _e158 = rr;
    x_2 = (_e158 * 0.001f);
    let _e162 = w_8;
    let _e165 = global.u[13];
    m_1 = ((_e162 * _e165.w) * 0.001f);
    let _e172 = x_2;
    let _e175 = m_1;
    let _e176 = rangeMask(_e172, 74.658f, 91.975f, _e175);
    mainC = (0.162f * _e176);
    let _e180 = x_2;
    let _e183 = m_1;
    let _e184 = rangeMask(_e180, 91.975f, 117.507f, _e183);
    mainB = (1.56f * _e184);
    let _e188 = x_2;
    let _e191 = m_1;
    let _e192 = rangeMask(_e188, 122.34f, 136.78f, _e191);
    mainA = (0.668f * _e192);
    let _e196 = x_2;
    let _e199 = m_1;
    let _e200 = rangeMask(_e196, 117.507f, 122.34f, _e199);
    dust = (0.045f * _e200);
    let _e204 = x_2;
    let _e210 = x_2;
    fine = ((0.19f * sin((_e204 * 2.83f))) + (0.115f * sin((_e210 * 7.31f))));
    let _e217 = m_1;
    if (_e217 < 0.35f) {
        let _e220 = fine;
        let _e222 = x_2;
        let _e228 = x_2;
        let _e235 = x_2;
        let _e244 = m_1;
        fine = (_e220 + ((((0.18f * sin((_e222 * 17.82f))) + (0.23f * sin((_e228 * 38.1f)))) + (0.19f * sin((_e235 * 109.3f)))) * (1f - smoothstep(0.01f, 0.35f, _e244))));
    }
    let _e249 = mainC;
    let _e250 = mainB;
    let _e252 = mainA;
    let _e254 = dust;
    let _e258 = fine;
    let _e261 = x_2;
    tau = ((((_e249 + _e250) + _e252) + _e254) * max(0.21f, ((1f + _e258) + (0.17f * cos((_e261 * 0.61f))))));
    let _e270 = tau;
    let _e272 = x_2;
    let _e275 = m_1;
    let _e276 = rangeMask(_e272, 133.41f, 133.735f, _e275);
    tau = (_e270 * (1f - _e276));
    let _e279 = tau;
    let _e281 = x_2;
    let _e284 = m_1;
    let _e285 = rangeMask(_e281, 136.487f, 136.529f, _e284);
    tau = (_e279 * (1f - _e285));
    let _e288 = tau;
    let _e290 = x_2;
    let _e293 = m_1;
    let _e294 = rangeMask(_e290, 139.826f, 139.932f, _e293);
    return (_e288 + (0.121f * _e294));
}

fn ringShadow(p_18: vec3<f32>, w_9: f32) -> f32 {
    var p_19: vec3<f32>;
    var w_10: f32;
    var t_2: f32;
    var tau_1: f32;

    p_19 = p_18;
    w_10 = w_9;
    let _e16 = global.u[8];
    let _e25 = global.u[8];
    let _e35 = global.u[8];
    let _e45 = global.u[12];
    let _e54 = global.u[8];
    if (((((i32((_e16.x + 0.1f)) != 7i) && (i32((_e25.x + 0.1f)) != 8i)) && (i32((_e35.x + 0.1f)) != 19i)) || (abs(_e45.z) < 0.0001f)) || (_e54.w < 0.03f)) {
        return 1f;
    }
    let _e60 = p_19;
    let _e65 = global.u[12];
    t_2 = (-(_e60.z) / _e65.z);
    let _e70 = t_2;
    if (_e70 <= 0f) {
        return 1f;
    }
    let _e74 = p_19;
    let _e75 = t_2;
    let _e78 = global.u[12];
    let _e84 = w_10;
    let _e89 = global.u[8];
    let _e94 = ringDepth(length((_e74 + (_e75 * _e78.xyz)).xy), (_e84 * (1f - (0.78f * _e89.w))));
    tau_1 = _e94;
    let _e98 = tau_1;
    let _e103 = global.u[12];
    return (0.05f + (0.95f * exp((-(_e98) / max(0.047f, abs(_e103.z))))));
}

fn rings(p_20: vec3<f32>, d_4: vec3<f32>, width_8: f32) -> vec4<f32> {
    var p_21: vec3<f32>;
    var d_5: vec3<f32>;
    var width_9: f32;
    var r_8: f32;
    var tau_2: f32;
    var particle: f32;
    var phase: f32;
    var grain: f32;
    var mu_3: f32;
    var mu0_: f32;
    var opacity: f32;
    var shadow_2: f32 = 1f;
    var point: vec3<f32>;
    var dir_6: vec3<f32>;
    var dist: f32;
    var ratio: f32;
    var phaseScatter: f32;
    var local_20: f32;
    var transmission: f32;
    var albedo_1: f32;
    var color_1: vec3<f32>;
    var light_2: vec3<f32>;

    p_21 = p_20;
    d_5 = d_4;
    width_9 = width_8;
    let _e16 = p_21;
    r_8 = length(_e16.xy);
    let _e20 = r_8;
    let _e23 = r_8;
    if ((_e20 > 3.32f) || (_e23 < 1.01f)) {
        return vec4(0f);
    }
    let _e29 = r_8;
    let _e30 = width_9;
    let _e33 = ringDepth(_e29, (_e30 * 0.72f));
    tau_2 = _e33;
    let _e35 = tau_2;
    if (_e35 < 0.0000001f) {
        return vec4(0f);
    }
    let _e43 = width_9;
    let _e46 = global.u[13];
    let _e52 = sat((1f - ((_e43 * _e46.w) / 1.6f)));
    particle = smoothstep(0f, 1f, _e52);
    let _e57 = global.u[9];
    let _e60 = r_8;
    phase = (_e57.w * pow((2f / _e60), 1.5f));
    let _e66 = r_8;
    let _e69 = global.u[13];
    let _e74 = phase;
    let _e75 = p_21;
    let _e81 = phase;
    let _e82 = p_21;
    let _e89 = noise3_(vec3<f32>(((_e66 * _e69.w) * 0.67f), (cos((_e74 + _e75.x)) * 33f), (sin((_e81 + _e82.y)) * 33f)));
    grain = _e89;
    let _e91 = tau_2;
    let _e97 = grain;
    let _e101 = particle;
    tau_2 = (_e91 * mix(1f, (0.04f + (2f * smoothstep(0.18f, 0.83f, _e97))), _e101));
    let _e105 = d_5;
    mu_3 = max(0.004f, abs(_e105.z));
    let _e113 = global.u[12];
    mu0_ = max(0.026f, abs(_e113.z));
    let _e120 = tau_2;
    let _e122 = mu_3;
    opacity = (1f - exp((-(_e120) / _e122)));
    let _e129 = p_21;
    let _e132 = global.u[13];
    point = (_e129 / _e132.xyz);
    let _e138 = global.u[12];
    let _e142 = global.u[13];
    dir_6 = normalize((_e138.xyz / _e142.xyz));
    let _e147 = point;
    let _e148 = dir_6;
    if (dot(_e147, _e148) < 0f) {
        {
            let _e152 = point;
            let _e153 = dir_6;
            dist = length(cross(_e152, _e153));
            let _e161 = dist;
            shadow_2 = mix(0.035f, 1f, smoothstep(0.981f, 1.014f, _e161));
        }
    }
    let _e164 = mu0_;
    let _e165 = mu0_;
    let _e166 = mu_3;
    ratio = (_e164 / (_e165 + _e166));
    let _e172 = d_5;
    let _e175 = global.u[12];
    let _e178 = sq(dot(_e172, _e175.xyz));
    let _e182 = d_5;
    let _e185 = global.u[12];
    let _e188 = sat(dot(_e182, _e185.xyz));
    phaseScatter = ((0.63f + (0.31f * _e178)) + (0.42f * pow(_e188, 6f)));
    let _e194 = d_5;
    let _e198 = global.u[12];
    if ((_e194.z * _e198.z) > 0f) {
        let _e206 = tau_2;
        let _e208 = mu0_;
        local_20 = exp(((-0.51f * _e206) / _e208));
    } else {
        local_20 = 1f;
    }
    let _e213 = local_20;
    transmission = _e213;
    let _e217 = tau_2;
    let _e221 = grain;
    let _e224 = sat(((0.39f + (0.32f * _e217)) + (0.15f * _e221)));
    albedo_1 = _e224;
    let _e230 = albedo_1;
    color_1 = (vec3<f32>(0.86f, 0.766f, 0.63f) * _e230);
    let _e235 = global.u[8];
    let _e244 = global.u[8];
    if ((i32((_e235.x + 0.1f)) == 8i) || (i32((_e244.x + 0.1f)) == 9i)) {
        let _e252 = color_1;
        color_1 = (_e252 * 0.18f);
    }
    let _e257 = global.u[8];
    if (i32((_e257.x + 0.1f)) == 19i) {
        let _e264 = color_1;
        color_1 = (_e264 * 0.43f);
    }
    let _e267 = color_1;
    let _e268 = phaseScatter;
    let _e272 = ratio;
    let _e276 = shadow_2;
    let _e278 = transmission;
    light_2 = ((((_e267 * _e268) * (0.07f + (0.95f * _e272))) * _e276) * _e278);
    let _e283 = global.u[12];
    let _e285 = opacity;
    let _e287 = light_2;
    let _e288 = ((_e283.w * _e285) * _e287);
    let _e289 = opacity;
    return vec4<f32>(_e288.x, _e288.y, _e288.z, _e289);
}

fn atmosphere(o_2: vec3<f32>, d_6: vec3<f32>, surfaceT: f32) -> vec4<f32> {
    var o_3: vec3<f32>;
    var d_7: vec3<f32>;
    var surfaceT_1: f32;
    var H: f32 = 0.00129f;
    var beta: vec3<f32> = vec3<f32>(0.044f, 0.103f, 0.247f);
    var haze: f32 = 0.021f;
    var aerosol: vec3<f32> = vec3<f32>(1f, 0.986f, 0.93f);
    var local_21: f32;
    var local_22: f32;
    var shell: vec2<f32>;
    var fromD: f32;
    var toD: f32;
    var samples: i32;
    var delta_3: f32;
    var col: vec3<f32> = vec3(0f);
    var through: vec3<f32> = vec3(1f);
    var angle: f32;
    var g: f32 = 0.72f;
    var ray: f32;
    var mie: f32;
    var j_1: i32 = 0i;
    var p_22: vec3<f32>;
    var height: f32;
    var mu_4: f32;
    var density: f32;
    var cloudDust: f32;
    var shadow_3: f32;
    var rb: vec3<f32>;
    var mb: vec3<f32>;
    var optical: vec3<f32>;
    var scatter: vec3<f32>;
    var slant: f32;
    var sunTr: vec3<f32>;
    var trans: vec3<f32>;
    var illumination: vec3<f32>;
    var opacity_1: f32;

    o_3 = o_2;
    d_7 = d_6;
    surfaceT_1 = surfaceT;
    let _e18 = global.u[8];
    let _e27 = global.u[8];
    let _e37 = global.u[8];
    let _e47 = global.u[8];
    let _e56 = global.u[8];
    let _e67 = global.u[8];
    let _e77 = global.u[8];
    let _e87 = global.u[8];
    let _e97 = global.u[8];
    let _e107 = global.u[8];
    if !((((((((((i32((_e18.x + 0.1f)) == 1i) || (i32((_e27.x + 0.1f)) == 3i)) || (i32((_e37.x + 0.1f)) == 5i)) || ((i32((_e47.x + 0.1f)) >= 6i) && (i32((_e56.x + 0.1f)) <= 10i))) || (i32((_e67.x + 0.1f)) == 13i)) || (i32((_e77.x + 0.1f)) == 14i)) || (i32((_e87.x + 0.1f)) == 16i)) || (i32((_e97.x + 0.1f)) == 17i)) || (i32((_e107.x + 0.1f)) == 20i))) {
        return vec4(0f);
    }
    let _e134 = global.u[8];
    let _e143 = global.u[8];
    if ((i32((_e134.x + 0.1f)) == 3i) || (i32((_e143.x + 0.1f)) == 16i)) {
        {
            H = 0.0032f;
            beta = vec3<f32>(0.002f, 0.003f, 0.006f);
            haze = 0.129f;
            aerosol = vec3<f32>(0.94f, 0.52f, 0.275f);
        }
    } else {
        let _e163 = global.u[8];
        let _e172 = global.u[8];
        if ((i32((_e163.x + 0.1f)) == 5i) || (i32((_e172.x + 0.1f)) == 10i)) {
            {
                let _e182 = global.u[8];
                if (i32((_e182.x + 0.1f)) == 10i) {
                    local_21 = 0.007f;
                } else {
                    local_21 = 0.0019f;
                }
                let _e192 = local_21;
                H = _e192;
                beta = vec3<f32>(0.024f, 0.043f, 0.061f);
                haze = 0.196f;
                aerosol = vec3<f32>(0.997f, 0.75f, 0.41f);
            }
        } else {
            let _e204 = global.u[8];
            let _e213 = global.u[8];
            let _e223 = global.u[8];
            let _e233 = global.u[8];
            if ((((i32((_e204.x + 0.1f)) >= 6i) && (i32((_e213.x + 0.1f)) <= 9i)) || (i32((_e223.x + 0.1f)) == 13i)) || (i32((_e233.x + 0.1f)) == 14i)) {
                {
                    let _e243 = global.u[8];
                    let _e252 = global.u[8];
                    let _e262 = global.u[8];
                    if (((i32((_e243.x + 0.1f)) == 6i) || (i32((_e252.x + 0.1f)) == 7i)) || (i32((_e262.x + 0.1f)) == 13i)) {
                        local_22 = 0.00069f;
                    } else {
                        local_22 = 0.0011f;
                    }
                    let _e273 = local_22;
                    H = _e273;
                    beta = vec3<f32>(0.014f, 0.028f, 0.065f);
                    haze = 0.012f;
                }
            }
        }
    }
    let _e279 = o_3;
    let _e280 = d_7;
    let _e283 = H;
    let _e286 = hitSphere(_e279, _e280, (1f + (8f * _e283)));
    shell = _e286;
    let _e289 = shell;
    fromD = max(0f, _e289.x);
    let _e293 = surfaceT_1;
    let _e294 = shell;
    toD = min(_e293, _e294.y);
    let _e298 = fromD;
    let _e299 = toD;
    if (_e298 >= _e299) {
        return vec4(0f);
    }
    let _e307 = global.u[8];
    samples = (3i + i32(((10f * _e307.z) + 0.5f)));
    let _e315 = toD;
    let _e316 = fromD;
    let _e318 = samples;
    delta_3 = ((_e315 - _e316) / f32(_e318));
    let _e328 = d_7;
    let _e332 = global.u[12];
    angle = dot(normalize(_e328), normalize(_e332.xyz));
    let _e341 = angle;
    let _e342 = sq(_e341);
    ray = (0.75f * (1f + _e342));
    let _e347 = g;
    let _e348 = g;
    let _e352 = g;
    let _e353 = sq(_e352);
    let _e356 = g;
    let _e358 = angle;
    mie = ((1f - (_e347 * _e348)) / pow(max(((1f + _e353) - ((2f * _e356) * _e358)), 0.001f), 1.5f));
    loop {
        let _e369 = j_1;
        if !((_e369 < 13i)) {
            break;
        }
        {
            let _e376 = j_1;
            let _e377 = samples;
            if (_e376 >= _e377) {
                break;
            }
            let _e379 = o_3;
            let _e380 = d_7;
            let _e381 = fromD;
            let _e382 = j_1;
            let _e386 = delta_3;
            p_22 = (_e379 + (_e380 * (_e381 + ((f32(_e382) + 0.5f) * _e386))));
            let _e393 = p_22;
            height = max(0f, (length(_e393) - 1f));
            let _e399 = p_22;
            let _e403 = global.u[12];
            mu_4 = dot(normalize(_e399), _e403.xyz);
            let _e407 = height;
            let _e409 = H;
            density = exp((-(_e407) / _e409));
            let _e413 = height;
            let _e416 = H;
            cloudDust = exp((-(_e413) / (0.5f * _e416)));
            let _e424 = mu_4;
            let _e426 = height;
            shadow_3 = smoothstep(-0.013f, 0.018f, (_e424 + sqrt((2f * _e426))));
            let _e432 = beta;
            let _e433 = density;
            rb = (_e432 * _e433);
            let _e437 = haze;
            let _e439 = cloudDust;
            mb = vec3(((2f * _e437) * _e439));
            let _e443 = rb;
            let _e444 = mb;
            let _e446 = delta_3;
            let _e447 = H;
            optical = ((_e443 + _e444) * (_e446 / _e447));
            let _e451 = rb;
            let _e452 = ray;
            let _e454 = mb;
            let _e455 = mie;
            let _e457 = aerosol;
            let _e460 = rb;
            let _e461 = mb;
            scatter = (((_e451 * _e452) + ((_e454 * _e455) * _e457)) / max((_e460 + _e461), vec3(0.0000001f)));
            let _e470 = mu_4;
            let _e472 = sq(max(0f, _e470));
            let _e474 = H;
            slant = (1f / sqrt((_e472 + (1.68f * _e474))));
            let _e480 = rb;
            let _e482 = mb;
            let _e486 = slant;
            sunTr = exp((-((_e480 + (0.5f * _e482))) * _e486));
            let _e490 = optical;
            trans = exp(-(_e490));
            let _e494 = scatter;
            let _e495 = sunTr;
            let _e497 = shadow_3;
            illumination = (((_e494 * _e495) * _e497) * 0.32f);
            let _e504 = global.u[8];
            if (_e504.z > 0.52f) {
                let _e508 = illumination;
                let _e510 = beta;
                let _e513 = mu_4;
                let _e515 = sat((0.3f + _e513));
                let _e517 = density;
                illumination = (_e508 + (((0.07f * _e510) * _e515) * _e517));
            }
            let _e520 = col;
            let _e521 = through;
            let _e522 = illumination;
            let _e525 = trans;
            col = (_e520 + ((_e521 * _e522) * (vec3(1f) - _e525)));
            let _e530 = through;
            let _e531 = trans;
            through = (_e530 * _e531);
        }
        continuing {
            let _e373 = j_1;
            j_1 = (_e373 + 1i);
        }
    }
    let _e534 = through;
    let _e541 = sat((1f - dot(_e534, vec3<f32>(0.25f, 0.55f, 0.2f))));
    opacity_1 = _e541;
    let _e543 = surfaceT_1;
    if (_e543 < 1000000f) {
        let _e546 = opacity_1;
        opacity_1 = (_e546 * 0.53f);
    }
    let _e549 = col;
    let _e552 = global.u[12];
    let _e554 = (_e549 * _e552.w);
    let _e555 = opacity_1;
    return vec4<f32>(_e554.x, _e554.y, _e554.z, _e555);
}

fn renderBody(ro: vec3<f32>, rd: vec3<f32>) -> vec4<f32> {
    var ro_1: vec3<f32>;
    var rd_1: vec3<f32>;
    var origin: vec3<f32>;
    var dir_7: vec3<f32>;
    var o_4: vec3<f32>;
    var d_8: vec3<f32>;
    var hit: vec2<f32>;
    var solid: bool;
    var local_23: f32;
    var t_3: f32;
    var scene: vec4<f32> = vec4(0f);
    var filterWidth: f32;
    var p_23: vec3<f32>;
    var mu_5: f32;
    var width_10: f32;
    var lod_16: f32;
    var local_24: i32;
    var limit_1: i32;
    var i_4: i32 = 0i;
    var h_5: f32;
    var section: vec2<f32>;
    var t1_: f32;
    var n_16: vec3<f32>;
    var normal_8: vec3<f32>;
    var vis_6: f32;
    var outColor: vec3<f32>;
    var sky: vec4<f32>;
    var local_25: f32;
    var tr: f32;
    var ring: vec4<f32>;
    var q_2: f32;
    var p_24: vec3<f32>;
    var axis: vec3<f32>;
    var delta_4: vec3<f32>;
    var len: f32;
    var opacity_2: f32;
    var b_2: f32;

    ro_1 = ro;
    rd_1 = rd;
    let _e14 = ro_1;
    let _e15 = local_3(_e14);
    origin = _e15;
    let _e17 = rd_1;
    let _e18 = local_3(_e17);
    dir_7 = normalize(_e18);
    let _e21 = origin;
    let _e24 = global.u[13];
    o_4 = (_e21 / _e24.xyz);
    let _e28 = dir_7;
    let _e31 = global.u[13];
    d_8 = (_e28 / _e31.xyz);
    let _e35 = o_4;
    let _e36 = d_8;
    let _e38 = hitSphere(_e35, _e36, 1f);
    hit = _e38;
    let _e40 = hit;
    let _e44 = hit;
    solid = ((_e40.x > 0f) && (_e44.y > 0f));
    let _e50 = solid;
    if _e50 {
        let _e51 = hit;
        local_23 = _e51.x;
    } else {
        local_23 = 10000000f;
    }
    let _e55 = local_23;
    t_3 = _e55;
    let _e64 = global.u[0];
    filterWidth = clamp((1.15f / max(1f, _e64.w)), 0.000001f, 0.04f);
    let _e72 = solid;
    if _e72 {
        {
            let _e73 = o_4;
            let _e74 = t_3;
            let _e75 = d_8;
            p_23 = (_e73 + (_e74 * _e75));
            let _e80 = d_8;
            let _e81 = p_23;
            mu_5 = max(0f, -(dot(_e80, _e81)));
            let _e87 = t_3;
            let _e90 = global.u[0];
            let _e95 = mu_5;
            width_10 = (max(0.0000005f, (_e87 / _e90.z)) / sqrt(max(0.025f, _e95)));
            let _e103 = global.u[7];
            let _e107 = width_10;
            lod_16 = max(0f, log2(((max(_e103.x, 64f) * _e107) / TAU)));
            let _e115 = global.u[8];
            let _e124 = global.u[8];
            let _e134 = global.u[8];
            let _e144 = global.u[8];
            if ((((i32((_e115.x + 0.1f)) == 1i) || (i32((_e124.x + 0.1f)) == 2i)) || (i32((_e134.x + 0.1f)) == 3i)) && (_e144.y > 0.12f)) {
                {
                    let _e151 = global.u[8];
                    if (_e151.y > 0.7f) {
                        local_24 = 4i;
                    } else {
                        local_24 = 2i;
                    }
                    let _e158 = local_24;
                    limit_1 = _e158;
                    loop {
                        let _e162 = i_4;
                        if !((_e162 < 4i)) {
                            break;
                        }
                        {
                            let _e169 = i_4;
                            let _e170 = limit_1;
                            if (_e169 >= _e170) {
                                break;
                            }
                            let _e172 = p_23;
                            let _e174 = lod_16;
                            let _e175 = terrain(normalize(_e172), _e174);
                            h_5 = _e175;
                            let _e177 = o_4;
                            let _e178 = d_8;
                            let _e180 = h_5;
                            let _e182 = hitSphere(_e177, _e178, (1f + _e180));
                            section = _e182;
                            let _e184 = section;
                            if (_e184.y < 0f) {
                                break;
                            }
                            let _e189 = section;
                            t1_ = max(0.0000001f, _e189.x);
                            let _e193 = t1_;
                            let _e194 = t_3;
                            let _e198 = width_10;
                            if (abs((_e193 - _e194)) < (0.1f * _e198)) {
                                break;
                            }
                            let _e201 = t1_;
                            t_3 = _e201;
                            let _e202 = o_4;
                            let _e203 = d_8;
                            let _e204 = t_3;
                            p_23 = (_e202 + (_e203 * _e204));
                        }
                        continuing {
                            let _e166 = i_4;
                            i_4 = (_e166 + 1i);
                        }
                    }
                }
            }
            let _e207 = p_23;
            n_16 = normalize(_e207);
            let _e210 = n_16;
            let _e213 = global.u[13];
            normal_8 = normalize((_e210 / _e213.xyz));
            let _e218 = p_23;
            let _e221 = global.u[13];
            let _e224 = filterWidth;
            let _e225 = ringShadow((_e218 * _e221.xyz), _e224);
            let _e226 = p_23;
            let _e229 = global.u[13];
            let _e232 = eclipse((_e226 * _e229.xyz));
            vis_6 = (_e225 * _e232);
            let _e238 = global.u[8];
            let _e247 = global.u[8];
            let _e256 = global.u[8];
            let _e267 = global.u[8];
            let _e277 = global.u[8];
            if ((((i32((_e238.x + 0.1f)) == 5i) || ((i32((_e247.x + 0.1f)) >= 6i) && (i32((_e256.x + 0.1f)) <= 10i))) || (i32((_e267.x + 0.1f)) == 13i)) || (i32((_e277.x + 0.1f)) == 14i)) {
                let _e285 = n_16;
                let _e286 = normal_8;
                let _e287 = dir_7;
                let _e288 = lod_16;
                let _e289 = vis_6;
                let _e290 = weather(_e285, _e286, _e287, _e288, _e289);
                outColor = _e290;
            } else {
                let _e291 = n_16;
                let _e292 = normal_8;
                let _e293 = dir_7;
                let _e294 = lod_16;
                let _e295 = width_10;
                let _e296 = vis_6;
                let _e297 = surface(_e291, _e292, _e293, _e294, _e295, _e296);
                outColor = _e297;
            }
            let _e298 = outColor;
            scene = vec4<f32>(_e298.x, _e298.y, _e298.z, 1f);
        }
    }
    let _e304 = o_4;
    let _e305 = d_8;
    let _e306 = t_3;
    let _e307 = atmosphere(_e304, _e305, _e306);
    sky = _e307;
    let _e309 = sky;
    let _e311 = sky;
    let _e314 = scene;
    scene = (_e309 + ((1f - _e311.w) * _e314));
    let _e319 = global.u[8];
    let _e328 = global.u[8];
    let _e338 = global.u[8];
    let _e348 = global.u[8];
    let _e358 = global.u[8];
    if (((((i32((_e319.x + 0.1f)) == 6i) || (i32((_e328.x + 0.1f)) == 7i)) || (i32((_e338.x + 0.1f)) == 8i)) || (i32((_e348.x + 0.1f)) == 9i)) || (i32((_e358.x + 0.1f)) == 19i)) {
        {
            let _e366 = origin;
            let _e369 = dir_7;
            if (abs(_e369.z) < 0.0000001f) {
                local_25 = 0.0000001f;
            } else {
                let _e375 = dir_7;
                local_25 = _e375.z;
            }
            let _e378 = local_25;
            tr = (-(_e366.z) / _e378);
            let _e381 = tr;
            let _e384 = tr;
            let _e385 = t_3;
            if ((_e381 > 0f) && (_e384 < _e385)) {
                {
                    let _e388 = origin;
                    let _e389 = tr;
                    let _e390 = dir_7;
                    let _e393 = dir_7;
                    let _e395 = tr;
                    let _e398 = global.u[0];
                    let _e402 = rings((_e388 + (_e389 * _e390)), _e393, max(0.0000001f, (_e395 / _e398.z)));
                    ring = _e402;
                    let _e404 = ring;
                    let _e406 = ring;
                    let _e409 = scene;
                    scene = (_e404 + ((1f - _e406.w) * _e409));
                }
            }
        }
    }
    let _e414 = global.u[8];
    if (i32((_e414.x + 0.1f)) == 12i) {
        {
            let _e422 = o_4;
            let _e423 = d_8;
            let _e426 = d_8;
            let _e427 = d_8;
            q_2 = max(0f, (-(dot(_e422, _e423)) / dot(_e426, _e427)));
            let _e432 = o_4;
            let _e433 = q_2;
            let _e434 = d_8;
            p_24 = (_e432 + (_e433 * _e434));
            let _e440 = global.u[12];
            let _e445 = global.u[13];
            axis = normalize((-(_e440.xyz) / _e445.xyz));
            let _e450 = p_24;
            let _e451 = axis;
            let _e452 = p_24;
            let _e453 = axis;
            delta_4 = (_e450 - (_e451 * max(dot(_e452, _e453), 0f)));
            let _e460 = p_24;
            len = length(_e460);
            let _e465 = global.u[15];
            let _e470 = len;
            let _e477 = len;
            let _e480 = delta_4;
            opacity_2 = (_e465.y * ((0.17f * exp((-0.56f * _e470))) + (0.22f * exp(((-0.15f * _e477) - (1.6f * length(_e480)))))));
            let _e489 = scene;
            let _e491 = scene;
            let _e493 = opacity_2;
            let _e499 = (_e491.xyz + (_e493 * vec3<f32>(0.58f, 0.8f, 0.93f)));
            scene.x = _e499.x;
            scene.y = _e499.y;
            scene.z = _e499.z;
            let _e507 = scene;
            let _e509 = opacity_2;
            scene.w = max(_e507.w, _e509);
        }
    }
    let _e513 = global.u[14];
    if (_e513.w > 0.5f) {
        {
            let _e517 = scene;
            b_2 = dot(_e517.xyz, vec3<f32>(0.23f, 0.66f, 0.11f));
            let _e527 = global.u[14];
            if (_e527.w < 1.5f) {
                let _e531 = scene;
                let _e537 = b_2;
                let _e539 = scene;
                let _e544 = global.u[15];
                let _e553 = (vec3<f32>(1.3f, 0.57f, 0.23f) * (_e537 + ((0.03f * _e539.w) * clamp((_e544.w / 300f), 0f, 2f))));
                scene.x = _e553.x;
                scene.y = _e553.y;
                scene.z = _e553.z;
            } else {
                let _e562 = global.u[14];
                if (_e562.w < 2.5f) {
                    let _e566 = scene;
                    let _e572 = b_2;
                    let _e573 = (vec3<f32>(0.52f, 0.58f, 1f) * _e572);
                    scene.x = _e573.x;
                    scene.y = _e573.y;
                    scene.z = _e573.z;
                } else {
                    let _e582 = global.u[14];
                    if (_e582.w < 4.5f) {
                        let _e586 = scene;
                        let _e592 = b_2;
                        let _e595 = ((vec3<f32>(0.55f, 0.75f, 1f) * _e592) * 0.24f);
                        scene.x = _e595.x;
                        scene.y = _e595.y;
                        scene.z = _e595.z;
                    } else {
                        let _e604 = global.u[14];
                        if (_e604.w < 5.5f) {
                            let _e608 = scene;
                            let _e614 = b_2;
                            let _e620 = ((vec3<f32>(0.8f, 0.33f, 0.13f) * sqrt(max(_e614, 0f))) * 0.5f);
                            scene.x = _e620.x;
                            scene.y = _e620.y;
                            scene.z = _e620.z;
                        } else {
                            let _e627 = scene;
                            let _e629 = b_2;
                            let _e630 = vec3(_e629);
                            scene.x = _e630.x;
                            scene.y = _e630.y;
                            scene.z = _e630.z;
                        }
                    }
                }
            }
        }
    }
    let _e639 = scene;
    return max(vec4(0f), _e639);
}

fn main_1() {
    var q_3: vec2<f32>;
    var rd_2: vec3<f32>;

    let _e10 = vUV_1;
    let _e16 = global.u[0];
    q_3 = ((_e10 - vec2(0.5f)) * _e16.xy);
    let _e22 = global.u[1];
    let _e24 = q_3;
    let _e29 = global.u[2];
    let _e31 = q_3;
    let _e37 = global.u[3];
    let _e41 = global.u[0];
    rd_2 = normalize((((_e22.xyz * _e24.x) + (_e29.xyz * _e31.y)) + (_e37.xyz * _e41.z)));
    let _e49 = global.u[4];
    let _e51 = rd_2;
    let _e52 = renderBody(_e49.xyz, _e51);
    let _e55 = global.u[4];
    frag = (_e52 * _e55.w);
    return;
}

@fragment 
fn main(@location(0) vUV: vec2<f32>) -> FragmentOutput {
    vUV_1 = vUV;
    main_1();
    let _e21 = frag;
    return FragmentOutput(_e21);
}
