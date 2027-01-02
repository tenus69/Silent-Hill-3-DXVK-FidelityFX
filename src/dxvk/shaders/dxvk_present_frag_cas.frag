#version 450

#extension GL_GOOGLE_include_directive : enable

#define A_GPU 1
#define A_GLSL 1
#include "cas/ffx_a.h"

#include "dxvk_present_common.glsl"

layout(location = 0) out vec4 o_color;
layout(constant_id = 9) const float c_cas_sharpness = 0.5;

// Load a source pixel and clamp sampling to the source rectangle.
AF3 CasLoad(ASU2 p) {
  ivec2 size = textureSize(s_image, 0);
  ivec2 lower = max(src_offset, ivec2(0));
  ivec2 upper = min(src_offset + src_extent, size) - ivec2(1);
  ivec2 coord = clamp(ivec2(p), lower, upper);

  return texelFetch(s_image, coord, 0).rgb;
}

// CAS requires linear RGB input.
void CasInput(
  inout AF1 r,
  inout AF1 g,
  inout AF1 b) {

  vec3 color = vec3(r, g, b);

  if (!c_src_is_srgb)
    color = srgb_to_linear(color);

  color = clamp(color, vec3(0.0), vec3(1.0));

  r = color.r;
  g = color.g;
  b = color.b;
}

#include "cas/ffx_cas.h"

void main() {
  ivec2 coord = ivec2(gl_FragCoord.xy)
    + src_offset - dst_offset;

  AU4 const0;
  AU4 const1;

  CasSetup(
    const0,
    const1,
    c_cas_sharpness,
    float(src_extent.x),
    float(src_extent.y),
    float(dst_extent.x),
    float(dst_extent.y));

  AF1 r, g, b;

  // Native-resolution sharpening without upscaling.
  CasFilter(r, g, b, uvec2(coord),
    const0, const1, true);

  vec4 original = texelFetch(s_image, coord, 0);

  // CAS returns linear RGB.
  vec4 sharpened = vec4(r, g, b, original.a);

  // Convert linear SDR to DXVK's internal scRGB representation.
  sharpened.rgb = nits_to_sc_rgb(
    sharpened.rgb * SDR_NITS);

  o_color = composite_image(sharpened);
  o_color = sc_rgb_to_output(o_color);
}
