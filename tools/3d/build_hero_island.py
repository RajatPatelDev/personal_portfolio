"""Build the Portfolio OS hero-island GLB asset.

Requirements:
    python -m pip install trimesh numpy

Run:
    python tools/3d/build_hero_island.py

Output:
    assets/models/hero/floating-island.glb
"""
from pathlib import Path
import math
import numpy as np
import trimesh
from trimesh.visual.material import PBRMaterial

ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "assets/models/hero/floating-island.glb"
scene = trimesh.Scene()

def material(name, rgb, metallic=0.0, roughness=0.8, alpha=1.0):
    return PBRMaterial(name=name, baseColorFactor=[*(channel / 255 for channel in rgb), alpha],
        metallicFactor=metallic, roughnessFactor=roughness,
        alphaMode="BLEND" if alpha < 1 else "OPAQUE", doubleSided=True)

M = {
    "rock": material("Basalt", [39, 61, 57]),
    "stone": material("Deep stone", [25, 43, 43]),
    "soil": material("Earth", [68, 78, 53]),
    "grass": material("Moss", [65, 104, 70]),
    "wood": material("Warm timber", [104, 72, 49]),
    "wall": material("Cabin graphite", [62, 83, 78], .18, .48),
    "roof": material("Roof metal", [30, 48, 49], .55, .32),
    "window": material("Illuminated glass", [120, 230, 209], .25, .2),
    "water": material("Waterfall", [48, 183, 190], .25, .12, .72),
    "leaf": material("Emerald foliage", [53, 111, 75]),
    "leaf2": material("Sage foliage", [86, 133, 83]),
    "trunk": material("Tree bark", [91, 65, 43]),
    "coat": material("Explorer coat", [23, 47, 53]),
    "skin": material("Explorer skin", [184, 132, 95]),
    "fur": material("Cat fur", [210, 211, 196]),
    "dark": material("Dark details", [34, 42, 40]),
    "gold": material("Warm lights", [238, 188, 105], .2, .25),
}

def add(mesh, name, mat):
    mesh.visual = trimesh.visual.TextureVisuals(material=mat)
    scene.add_geometry(mesh, geom_name=name, node_name=name)

def box(name, size, pos, mat):
    mesh = trimesh.creation.box(extents=size)
    mesh.apply_translation(pos)
    add(mesh, name, mat)

def ico(name, pos, scale, mat, subdivisions=1):
    mesh = trimesh.creation.icosphere(subdivisions=subdivisions)
    mesh.apply_scale(scale)
    mesh.apply_translation(pos)
    add(mesh, name, mat)

# Floating rock, earth shelf and grassy island top.
ico("Floating island", (0, -.35, 0), (1.72, .48, 1.05), M["rock"], 2)
ico("Left rock shelf", (-.9, -.62, .05), (.56, .32, .65), M["stone"])
ico("Right rock shelf", (.88, -.62, -.02), (.62, .3, .58), M["stone"])
for name, radius, height, y, mat in [
    ("Earth shelf", 1.48, .18, -.12, M["soil"]),
    ("Grass surface", 1.44, .055, -.005, M["grass"]),
]:
    mesh = trimesh.creation.cylinder(radius=radius, height=height, sections=24)
    mesh.apply_scale([1.08, 1, .78])
    mesh.apply_translation([0, y, 0])
    add(mesh, name, mat)

# Cabin, warm windows, roof and deck.
box("Cabin body", (.82, .48, .62), (-.12, .28, .12), M["wall"])
for side in (-1, 1):
    roof = trimesh.creation.box(extents=(.52, .055, .76))
    roof.apply_transform(trimesh.transformations.rotation_matrix(
        side * math.radians(34), [0, 0, 1]))
    roof.apply_translation([-.12, .58, .12])
    add(roof, "Cabin roof", M["roof"])
box("Window left", (.24, .22, .025), (-.28, .32, .44), M["window"])
box("Window right", (.24, .22, .025), (.03, .32, .44), M["window"])
box("Cabin door", (.13, .28, .03), (.25, .2, .44), M["wood"])
box("Cabin deck", (1.02, .08, .82), (-.12, .04, .08), M["wood"])

# Stylized trees with trunks and layered foliage.
for index, (x, z, scale) in enumerate([(.82, -.24, 1.12), (-.98, -.18, .78), (.55, .68, .56)]):
    trunk = trimesh.creation.cylinder(radius=.045 * scale, height=.48 * scale, sections=7)
    trunk.apply_translation([x, .20 * scale, z])
    add(trunk, f"Tree trunk {index}", M["trunk"])
    for layer, (dx, dy, dz, radius) in enumerate([
        (0, .52, 0, .28), (.12, .68, .02, .23),
        (-.12, .73, -.02, .2), (.02, .9, 0, .16)
    ]):
        ico(f"Tree canopy {index}-{layer}",
            (x + dx * scale, .20 * scale + dy * scale, z + dz * scale),
            (radius * scale, radius * 1.18 * scale, radius * scale),
            M["leaf"] if layer % 2 == 0 else M["leaf2"])

for index, (x, z, radius) in enumerate([
    (-.68, .5, .14), (.42, .55, .12), (1.12, .22, .15),
    (-1.2, .1, .12), (.2, -.48, .1)
]):
    ico(f"Shrub {index}", (x, .08, z), (radius, radius * .72, radius), M["leaf2"])

# Waterfall ribbons and lower splash rock.
for index in range(4):
    ribbon = trimesh.creation.box(extents=(.055, 1.08, .035))
    ribbon.apply_translation([.78 + index * .075, -.68, .47 + index * .012])
    add(ribbon, f"Waterfall ribbon {index}", M["water"])
ico("Waterfall lower rock", (.91, -1.12, .45), (.35, .18, .32), M["stone"])

# Small explorer and companion cat.
ico("Explorer torso", (-.58, .18, .48), (.105, .19, .10), M["coat"])
ico("Explorer head", (-.58, .40, .49), (.075, .08, .075), M["skin"])
ico("Explorer hair", (-.58, .45, .48), (.078, .045, .078), M["dark"])
box("Explorer legs", (.26, .08, .15), (-.53, .035, .5), M["dark"])
box("Explorer backpack", (.10, .17, .08), (-.69, .2, .48), M["gold"])
ico("Cat body", (.24, .12, .62), (.17, .11, .105), M["fur"], 2)
ico("Cat head", (.36, .23, .63), (.105, .105, .095), M["fur"], 2)
for index, x in enumerate((.30, .41)):
    ear = trimesh.creation.cone(radius=.045, height=.105, sections=5)
    ear.apply_translation([x, .34, .63])
    add(ear, f"Cat ear {index}", M["fur"])
ico("Cat tail", (.08, .22, .61), (.12, .025, .03), M["dark"])

# Warm path lights.
for index, (x, z) in enumerate([(-.62, .24), (.52, .32)]):
    ico(f"Path light {index}", (x, .10, z), (.035, .035, .035), M["gold"])

# Upper glass hemisphere, not a full sphere, to keep the island open and readable.
vertices, faces = [], []
lat_steps, lon_steps, radius = 18, 64, 1.95
for iy in range(lat_steps + 1):
    phi = (math.pi / 2) * iy / lat_steps
    for ix in range(lon_steps + 1):
        theta = 2 * math.pi * ix / lon_steps
        vertices.append([
            radius * math.cos(phi) * math.cos(theta) * 1.08,
            radius * math.sin(phi) * .9 - .02,
            radius * math.cos(phi) * math.sin(theta) * .86,
        ])
for iy in range(lat_steps):
    for ix in range(lon_steps):
        a, b = iy * (lon_steps + 1) + ix, (iy + 1) * (lon_steps + 1) + ix
        faces.extend([[a, b, a + 1], [a + 1, b, b + 1]])
dome = trimesh.Trimesh(vertices=np.asarray(vertices), faces=np.asarray(faces), process=False)
dome.visual = trimesh.visual.TextureVisuals(material=material(
    "Glass canopy", [171, 230, 221], .05, .16, .13))
scene.add_geometry(dome, geom_name="Glass dome", node_name="Glass dome")

# Merge meshes by material to reduce draw calls in the browser.
optimized = trimesh.Scene()
groups = {}
for mesh in scene.geometry.values():
    key = mesh.visual.material.name
    groups.setdefault(key, []).append(mesh)
for key, meshes in groups.items():
    merged = trimesh.util.concatenate(meshes)
    merged.visual = trimesh.visual.TextureVisuals(material=meshes[0].visual.material)
    optimized.add_geometry(merged, geom_name=key, node_name=key)

OUTPUT.parent.mkdir(parents=True, exist_ok=True)
OUTPUT.write_bytes(optimized.export(file_type="glb"))
print(f"Created {OUTPUT} ({OUTPUT.stat().st_size:,} bytes, {len(optimized.geometry)} draw groups)")
