# Rebuilding the 3D bust

The point cloud in `me-points.bin` is generated from `me.jpeg`. To rebuild it from a new photo:

```bash
pip install onnxruntime opencv-python numpy pillow
mkdir -p models build
curl -L -o models/u2net_human_seg.onnx https://github.com/danielgatis/rembg/releases/download/v0.0.0/u2net_human_seg.onnx
curl -L -o models/da_vits.onnx https://github.com/fabio-sim/Depth-Anything-ONNX/releases/download/v1.0.0/depth_anything_vits14.onnx

python tools/infer.py me.jpeg                         # -> build/mask.png, build/depth.npy
python tools/points.py me.jpeg 24000 me-points.bin    # -> the binary the page loads
```

`points.py` has a few photo-specific lines (the vertical crop and the cut that removes my raised hand); adjust or delete them for a different photo.

File format: `uint32 N`, then `int16[N*3]` positions (x, y, z × 10000), then `uint8[N*2]` (brightness, edge strength).
