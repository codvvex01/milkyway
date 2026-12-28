struct U {
    u: array<vec4<f32>, 32>,
}

struct FragmentOutput {
    @location(0) frag: vec4<f32>,
}

const sunGal: vec3<f32> = vec3<f32>(-8.178f, 0f, 0.0208f);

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

fn dust550_(ij: vec2<f32>, slice: f32) -> f32 {
    var ij_1: vec2<f32>;
    var slice_1: f32;
    var tile: vec2<f32>;
    var uv: vec2<f32>;
    var v: f32;

    ij_1 = ij;
    slice_1 = slice;
    let _e12 = slice_1;
    let _e18 = slice_1;
    tile = vec2<f32>((_e12 - (floor((_e12 / 8f)) * 8f)), floor((_e18 / 8f)));
    let _e24 = tile;
    let _e27 = ij_1;
    uv = ((((_e24 * 128f) + clamp(_e27, vec2(0f), vec2(127f))) + vec2(0.5f)) / vec2(1024f));
    let _e41 = uv;
    let _e43 = textureSampleLevel(texSlot1_, sTex, _e41, 0f);
    v = _e43.x;
    let _e48 = v;
    return (0.25f * (exp((5.549076f * _e48)) - 1f));
}

fn constrainedISM(p: vec3<f32>, verticalStep: f32, baseline: vec2<f32>, weight: f32) -> vec2<f32> {
    var p_1: vec3<f32>;
    var verticalStep_1: f32;
    var baseline_1: vec2<f32>;
    var weight_1: f32;
    var localPc: vec3<f32>;
    var fields: vec2<f32>;
    var mass: f32;
    var height: f32;
    var sigma: f32;
    var dz: f32;
    var rho: f32;
    var molExt: f32;
    var observed: vec2<f32>;
    var ijk: vec3<f32>;
    var edge: vec3<f32>;
    var i: f32;
    var a: f32;
    var boundary: f32;

    p_1 = p;
    verticalStep_1 = verticalStep;
    baseline_1 = baseline;
    weight_1 = weight;
    let _e16 = weight_1;
    let _e19 = p_1;
    if ((_e16 <= 0.0001f) || (abs(_e19.z) > 1.3f)) {
        let _e25 = baseline_1;
        return _e25;
    }
    let _e26 = p_1;
    localPc = ((_e26 - sunGal) * 1000f);
    let _e32 = p_1;
    let _e40 = textureSampleLevel(texSlot1_, sTex, (vec2(0.5f) + (_e32.xy / vec2(40f))), 0f);
    fields = _e40.yz;
    let _e45 = fields;
    mass = (0.125f * (exp((8.31801f * _e45.x)) - 1f));
    let _e54 = fields;
    height = ((1.6f * _e54.y) - 0.8f);
    let _e63 = verticalStep_1;
    let _e64 = verticalStep_1;
    sigma = sqrt((0.005625f + ((_e63 * _e64) / 12f)));
    let _e71 = p_1;
    let _e73 = height;
    let _e75 = sigma;
    dz = ((_e71.z - _e73) / _e75);
    let _e78 = mass;
    let _e83 = dz;
    let _e85 = dz;
    let _e89 = sigma;
    rho = (((_e78 * 0.3989423f) * exp(((-0.5f * _e83) * _e85))) / _e89);
    let _e92 = rho;
    molExt = ((_e92 * 0.921034f) / 24f);
    let _e98 = baseline_1;
    let _e99 = molExt;
    observed = (_e98 + (_e99 * vec2<f32>(0.24f, 0.56f)));
    let _e106 = localPc;
    ijk = ((_e106 + vec3<f32>(1575f, 1575f, 375f)) * 0.04f);
    let _e115 = ijk;
    let _e120 = ijk;
    edge = min(_e115, (vec3<f32>(127f, 127f, 31f) - _e120));
    let _e124 = edge;
    if all((_e124 > vec3(0f))) {
        {
            let _e129 = ijk;
            i = floor(_e129.z);
            let _e133 = ijk;
            let _e135 = i;
            let _e136 = dust550_(_e133.xy, _e135);
            let _e137 = ijk;
            let _e140 = i;
            let _e144 = dust550_(_e137.xy, min(31f, (_e140 + 1f)));
            let _e145 = ijk;
            a = mix(_e136, _e144, fract(_e145.z));
            let _e152 = edge;
            let _e154 = edge;
            let _e160 = edge;
            boundary = (smoothstep(0f, 5f, min(_e152.x, _e154.y)) * smoothstep(0f, 3f, _e160.z));
            let _e166 = observed;
            let _e169 = a;
            let _e171 = boundary;
            observed.y = mix(_e166.y, (0.921034f * _e169), _e171);
        }
    }
    let _e173 = baseline_1;
    let _e174 = observed;
    let _e175 = weight_1;
    return mix(_e173, _e174, vec2(_e175));
}

fn random(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;
    var v_1: vec3<f32>;

    p_3 = p_2;
    let _e10 = p_3;
    v_1 = fract((_e10.xyx * vec3<f32>(0.1031f, 0.103f, 0.0973f)));
    let _e19 = v_1;
    let _e20 = v_1;
    let _e21 = v_1;
    v_1 = (_e19 + vec3(dot(_e20, (_e21.yzx + vec3(33.33f)))));
    let _e29 = v_1;
    let _e31 = v_1;
    let _e34 = v_1;
    return fract(((_e29.x + _e31.y) * _e34.z));
}

fn main_1() {
    var q: vec2<f32>;
    var rd: vec3<f32>;
    var ro: vec3<f32>;
    var bg: vec3<f32> = vec3<f32>(0.00028f, 0.00043f, 0.00078f);
    var inv: vec3<f32>;
    var box: vec3<f32> = vec3<f32>(19.97f, 19.97f, 2.4f);
    var a_1: vec3<f32>;
    var b: vec3<f32>;
    var l: vec3<f32>;
    var h: vec3<f32>;
    var t0_: f32;
    var t1_: f32;
    var sum: vec3<f32> = vec3(0f);
    var trans: vec3<f32> = vec3(1f);
    var jitter: f32;
    var N: f32;
    var anchor: f32;
    var inside: f32;
    var grazing: f32;
    var mid: f32;
    var bend: f32;
    var lod: f32;
    var band: f32;
    var ci: f32;
    var boost: f32;
    var prev: f32;
    var i_1: i32 = 0i;
    var frac: f32;
    var m: f32;
    var local: f32;
    var nextT: f32;
    var ds: f32;
    var t: f32;
    var p_4: vec3<f32>;
    var r: f32;
    var o: f32;
    var warp: f32;
    var z: f32;
    var shear: f32;
    var rot: vec2<f32>;
    var footprint: f32;
    var level: f32;
    var map: vec3<f32>;
    var vz: f32;
    var medium: vec2<f32>;
    var gas: f32;
    var tau: f32;
    var young: f32;
    var ha: f32;
    var thin: f32;
    var thick: f32;
    var old: f32;
    var bulge: f32;
    var bp: vec3<f32>;
    var bar: f32;
    var dist: f32;
    var local_1: f32;
    var local_2: f32;
    var halfT: vec3<f32>;
    var warm: vec3<f32>;
    var blue: vec3<f32>;
    var pink: vec3<f32>;
    var glow: vec3<f32>;

    let _e8 = vUV_1;
    let _e14 = global.u[0];
    q = ((_e8 - vec2(0.5f)) * _e14.xy);
    let _e18 = q;
    let _e22 = global.u[1];
    let _e25 = q;
    let _e29 = global.u[2];
    let _e35 = global.u[0];
    let _e39 = global.u[3];
    rd = normalize((((_e18.x * _e22.xyz) + (_e25.y * _e29.xyz)) + (_e35.z * _e39.xyz)));
    let _e47 = global.u[4];
    ro = _e47.xyz;
    let _e56 = rd;
    inv = (vec3(1f) / (_e56 + vec3(0.0000001f)));
    let _e68 = box;
    let _e70 = ro;
    let _e72 = inv;
    a_1 = ((-(_e68) - _e70) * _e72);
    let _e75 = box;
    let _e76 = ro;
    let _e78 = inv;
    b = ((_e75 - _e76) * _e78);
    let _e81 = a_1;
    let _e82 = b;
    l = min(_e81, _e82);
    let _e85 = a_1;
    let _e86 = b;
    h = max(_e85, _e86);
    let _e89 = l;
    let _e91 = l;
    let _e94 = l;
    t0_ = max(max(max(_e89.x, _e91.y), _e94.z), 0f);
    let _e100 = h;
    let _e102 = h;
    let _e105 = h;
    t1_ = min(min(_e100.x, _e102.y), _e105.z);
    let _e109 = t1_;
    let _e110 = t0_;
    let _e114 = global.u[4];
    if ((_e109 <= _e110) || (_e114.w < 1f)) {
        {
            let _e119 = bg;
            frag = vec4<f32>(_e119.x, _e119.y, _e119.z, 1f);
            return;
        }
    }
    let _e131 = vUV_1;
    let _e134 = global.u[0];
    let _e138 = random(floor((_e131 * _e134.xy)));
    jitter = _e138;
    let _e142 = global.u[6];
    N = _e142.y;
    let _e147 = global.u[7];
    let _e154 = global.u[6];
    anchor = (_e147.x * (1f - smoothstep(0.1f, 1f, abs(_e154.w))));
    let _e164 = ro;
    let _e172 = ro;
    inside = ((1f - smoothstep(13f, 20f, length(_e164.xy))) * (1f - smoothstep(0.04f, 2f, abs(_e172.z))));
    let _e179 = inside;
    let _e183 = rd;
    grazing = (_e179 * (1f - smoothstep(0.2f, 0.6f, abs(_e183.z))));
    let _e190 = ro;
    let _e193 = inv;
    let _e196 = t0_;
    let _e198 = t1_;
    let _e199 = t0_;
    mid = clamp((((-(_e190.z) * _e193.z) - _e196) / (_e198 - _e199)), 0f, 1f);
    let _e208 = rd;
    bend = (smoothstep(0.04f, 0.32f, abs(_e208.z)) * 0.78f);
    let _e217 = t0_;
    let _e220 = global.u[0];
    let _e225 = global.u[4];
    lod = max(0f, (log2(max(0.001f, (((_e217 / _e220.z) * _e225.w) / 40f))) - 0.7f));
    let _e238 = global.u[6];
    band = _e238.x;
    let _e243 = global.u[6];
    ci = _e243.z;
    let _e248 = ci;
    boost = mix(0.34f, 1f, _e248);
    let _e251 = t0_;
    prev = _e251;
    loop {
        let _e255 = i_1;
        if !((_e255 < 128i)) {
            break;
        }
        {
            let _e262 = i_1;
            let _e264 = N;
            if (f32(_e262) >= _e264) {
                break;
            }
            let _e266 = i_1;
            let _e270 = N;
            frac = ((f32(_e266) + 1f) / _e270);
            let _e273 = frac;
            let _e274 = frac;
            let _e275 = frac;
            let _e277 = grazing;
            let _e281 = bend;
            frac = mix(_e273, (_e274 * _e275), ((_e277 * 0.935f) * (1f - _e281)));
            let _e285 = frac;
            let _e286 = mid;
            m = (_e285 - _e286);
            let _e289 = t0_;
            let _e290 = t1_;
            let _e291 = t0_;
            let _e293 = mid;
            let _e294 = m;
            let _e296 = m;
            let _e299 = m;
            if (_e299 < 0f) {
                let _e302 = mid;
                local = _e302;
            } else {
                let _e304 = mid;
                local = (1f - _e304);
            }
            let _e307 = local;
            let _e310 = bend;
            nextT = (_e289 + ((_e290 - _e291) * (_e293 + (_e294 * mix(1f, (abs(_e296) / max(0.0001f, _e307)), _e310)))));
            let _e317 = nextT;
            let _e318 = prev;
            ds = (_e317 - _e318);
            let _e321 = prev;
            let _e322 = ds;
            let _e325 = jitter;
            let _e329 = inside;
            t = (_e321 + (_e322 * (0.5f + ((0.5f - _e325) * mix(0.66f, 0.36f, _e329)))));
            let _e336 = nextT;
            prev = _e336;
            let _e337 = ro;
            let _e338 = t;
            let _e339 = rd;
            p_4 = (_e337 + (_e338 * _e339));
            let _e343 = p_4;
            r = (length(_e343.xy) + 0.0001f);
            let _e349 = r;
            if (_e349 > 18f) {
                continue;
            }
            let _e353 = r;
            o = max(0f, (_e353 - 8f));
            let _e359 = o;
            let _e364 = p_4;
            let _e368 = p_4;
            let _e373 = r;
            warp = (((0.016f * pow(_e359, 1.62f)) * ((0.921f * _e364.y) + (0.389f * _e368.x))) / _e373);
            let _e376 = p_4;
            let _e378 = warp;
            let _e382 = o;
            z = (abs((_e376.z - _e378)) / (1f + (_e382 * 0.046f)));
            let _e390 = global.u[6];
            let _e395 = r;
            shear = ((_e390.w * 0.235f) / max(1f, _e395));
            let _e399 = shear;
            let _e401 = shear;
            let _e403 = shear;
            let _e406 = shear;
            let _e411 = p_4;
            rot = (mat2x2<f32>(vec2<f32>(cos(_e399), sin(_e401)), vec2<f32>(-(sin(_e403)), cos(_e406))) * _e411.xy);
            let _e415 = ds;
            let _e418 = global.u[4];
            footprint = ((_e415 * _e418.w) * 0.012f);
            let _e424 = lod;
            let _e425 = lod;
            let _e427 = footprint;
            let _e431 = grazing;
            level = mix(_e424, max(_e425, log2(max(1f, _e427))), _e431);
            let _e435 = rot;
            let _e441 = level;
            let _e442 = textureSampleLevel(texSlot0_, sTex, (vec2(0.5f) + (_e435 / vec2(40f))), _e441);
            map = ((exp((_e442.xyz * 3.4f)) - vec3(1f)) / vec3(3f));
            let _e454 = z;
            vz = exp((-(_e454) * 9f));
            let _e460 = p_4;
            let _e461 = ds;
            let _e462 = rd;
            let _e465 = map;
            let _e467 = vz;
            let _e469 = map;
            let _e471 = vz;
            let _e473 = vz;
            let _e478 = anchor;
            let _e479 = constrainedISM(_e460, (_e461 * _e462.z), vec2<f32>((_e465.y * _e467), (((_e469.y * _e471) * _e473) * 10.6f)), _e478);
            medium = _e479;
            let _e481 = medium;
            let _e485 = global.u[5];
            gas = (_e481.x * _e485.z);
            let _e489 = medium;
            let _e493 = global.u[5];
            let _e496 = ds;
            tau = ((_e489.y * _e493.w) * _e496);
            let _e499 = map;
            let _e502 = map;
            let _e506 = vz;
            let _e508 = r;
            let _e516 = global.u[5];
            young = ((((_e499.x + (0.15f * _e502.z)) * _e506) * exp((-(_e508) * 0.103f))) * _e516.y);
            let _e520 = map;
            let _e522 = vz;
            let _e524 = vz;
            let _e528 = global.u[5];
            ha = (((_e520.z * _e522) * _e524) * _e528.z);
            let _e532 = z;
            let _e536 = r;
            thin = exp(((-(_e532) * 3.55f) - (_e536 * 0.304f)));
            let _e542 = z;
            let _e546 = r;
            thick = exp(((-(_e542) * 1.16f) - (_e546 * 0.414f)));
            let _e553 = thin;
            let _e556 = thick;
            let _e561 = global.u[5];
            old = (((0.41f * _e553) + (0.062f * _e556)) * _e561.x);
            bulge = 0f;
            let _e567 = r;
            if (_e567 < 6f) {
                {
                    let _e570 = rot;
                    let _e578 = rot;
                    let _e585 = p_4;
                    bp = vec3<f32>((dot(_e570, vec2<f32>(-0.891f, 0.454f)) * 0.58f), (dot(_e578, vec2<f32>(0.454f, 0.891f)) * 1.68f), (_e585.z * 1.96f));
                    let _e591 = bp;
                    bar = length(_e591);
                    let _e594 = p_4;
                    let _e595 = _e594.xy;
                    let _e596 = p_4;
                    dist = length(vec3<f32>(_e595.x, _e595.y, (_e596.z * 1.36f)));
                    let _e608 = bar;
                    let _e613 = dist;
                    let _e621 = r;
                    let _e625 = z;
                    let _e633 = dist;
                    let _e642 = global.u[5];
                    bulge = (((((1.34f * exp((-1.32f * _e608))) + (1.62f * exp((-(_e613) * 2.15f)))) + (5f * exp(((-(_e621) * 7f) - (_e625 * 14f))))) + (12f * exp((-(_e633) * 38f)))) * _e642.x);
                    let _e645 = tau;
                    let _e647 = r;
                    let _e654 = z;
                    let _e662 = global.u[5];
                    let _e665 = ds;
                    tau = (_e645 + (((0.65f * exp(((-(abs((_e647 - 0.19f))) * 18f) - (_e654 * 20f)))) * _e662.w) * _e665));
                }
            }
            let _e668 = tau;
            let _e675 = band;
            if (_e675 == 5f) {
                local_2 = 0f;
            } else {
                let _e679 = band;
                if (_e679 == 1f) {
                    local_1 = 0.23f;
                } else {
                    local_1 = 1f;
                }
                let _e685 = local_1;
                local_2 = _e685;
            }
            let _e687 = local_2;
            halfT = exp(((-(_e668) * vec3<f32>(0.36f, 0.5f, 0.72f)) * _e687));
            let _e695 = bulge;
            let _e697 = old;
            warm = ((vec3<f32>(1f, 0.693f, 0.405f) * _e695) + (_e697 * vec3<f32>(0.92f, 0.822f, 0.747f)));
            let _e705 = young;
            let _e711 = boost;
            blue = ((_e705 * vec3<f32>(0.38f, 0.6f, 1.04f)) * _e711);
            let _e714 = ha;
            let _e722 = boost;
            pink = (((_e714 * vec3<f32>(1f, 0.102f, 0.22f)) * 0.39f) * _e722);
            let _e725 = warm;
            let _e726 = blue;
            let _e728 = pink;
            let _e730 = gas;
            glow = (((_e725 + _e726) + _e728) + (_e730 * vec3<f32>(0.013f, 0.009f, 0.006f)));
            let _e738 = band;
            if (_e738 == 1f) {
                let _e741 = warm;
                let _e747 = gas;
                let _e755 = blue;
                glow = (((_e741 * vec3<f32>(1f, 0.8f, 0.72f)) + (_e747 * vec3<f32>(0.63f, 0.16f, 0.04f))) + (0.24f * _e755));
            }
            let _e758 = band;
            let _e761 = band;
            if ((_e758 == 2f) || (_e761 == 3f)) {
                let _e765 = warm;
                let _e768 = blue;
                let _e775 = pink;
                glow = (((_e765 * 0.08f) + (_e768 * vec3<f32>(0.75f, 1.6f, 1.86f))) + (_e775 * 0.75f));
            }
            let _e779 = band;
            if (_e779 == 4f) {
                let _e786 = thick;
                let _e789 = bulge;
                let _e793 = ha;
                let _e798 = pink;
                glow = ((vec3<f32>(0.27f, 0.64f, 1f) * (((_e786 * 0.6f) + (_e789 * 0.54f)) + (_e793 * 0.36f))) + (_e798 * 0.36f));
            }
            let _e802 = band;
            if (_e802 == 5f) {
                let _e809 = gas;
                let _e812 = map;
                let _e814 = vz;
                let _e820 = global.u[5];
                let _e825 = pink;
                glow = ((vec3<f32>(0.13f, 0.5f, 0.57f) * ((_e809 * 0.6f) + (((_e812.x * _e814) * 0.2f) * _e820.z))) + _e825);
            }
            let _e827 = sum;
            let _e828 = trans;
            let _e829 = halfT;
            let _e831 = glow;
            let _e833 = ds;
            let _e838 = r;
            sum = (_e827 + ((((_e828 * _e829) * _e831) * _e833) * (1f - smoothstep(14f, 18f, _e838))));
            let _e843 = trans;
            let _e844 = halfT;
            let _e845 = halfT;
            trans = (_e843 * (_e844 * _e845));
            let _e848 = trans;
            if (_e848.x < 0.004f) {
                break;
            }
        }
        continuing {
            let _e259 = i_1;
            i_1 = (_e259 + 1i);
        }
    }
    let _e852 = sum;
    let _e855 = jitter;
    sum = (_e852 * (0.88f + (0.24f * _e855)));
    let _e859 = bg;
    let _e860 = sum;
    let _e864 = ci;
    let _e866 = inside;
    let _e869 = (_e859 + (_e860 * mix(1f, mix(0.008f, 0.028f, _e864), _e866)));
    frag = vec4<f32>(_e869.x, _e869.y, _e869.z, 1f);
    return;
}

@fragment 
fn main(@location(0) vUV: vec2<f32>) -> FragmentOutput {
    vUV_1 = vUV;
    main_1();
    let _e17 = frag;
    return FragmentOutput(_e17);
}
