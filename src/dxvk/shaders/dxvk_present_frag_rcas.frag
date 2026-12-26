#version 450

#extension GL_GOOGLE_include_directive : enable

#define A_GPU 1
#define A_GLSL 1
#include "ffx_a.h"

#define FSR_RCAS_F 1
#include "ffx_fsr1.h"

#include "dxvk_present_common.glsl"

layout(location = 0) out vec4 o_color;
layout(constant_id = 8) const float c_rcas_sharpness = 1.0;

// Load a source pixel for AMD RCAS.
AF4 FsrRcasLoadF(ASU2 p) {
  ivec2 size = textureSize(s_image, 0);
  ivec2 coord = clamp(ivec2(p), ivec2(0), size - ivec2(1));

  return texelFetch(s_image, coord, 0);
}

// No additional input color conversion.
void FsrRcasInputF(
  inout AF1 r,
  inout AF1 g,
  inout AF1 b) {
}

void main() {
  ivec2 coord = ivec2(gl_FragCoord.xy) + src_offset - dst_offset;

  AU4 con;
  FsrRcasCon(con, c_rcas_sharpness);

  AF1 r, g, b;
  FsrRcasF(r, g, b, uvec2(coord), con);

  vec4 original = texelFetch(s_image, coord, 0);
  vec4 sharpened = vec4(r, g, b, original.a);

  o_color = input_to_sc_rgb(sharpened);
  o_color = composite_image(o_color);
  o_color = sc_rgb_to_output(o_color);
}
