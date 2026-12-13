# Walk models: credits

Everything in `public/walk/models/` was modelled for this site in Blender,
except these props in the office, downloaded from Poly Haven under CC0
(public domain; credit is not required, but given here):

- SchoolChair_01: https://polyhaven.com/a/SchoolChair_01
- ceramic_vase_01: https://polyhaven.com/a/ceramic_vase_01
- ceramic_vase_02: https://polyhaven.com/a/ceramic_vase_02
- ceramic_vase_04: https://polyhaven.com/a/ceramic_vase_04
- gallinera_chair: https://polyhaven.com/a/gallinera_chair
- pachira_aquatica_01: https://polyhaven.com/a/pachira_aquatica_01

Sky (not a model): the walk's evening sky is "Evening Road 01 (Pure Sky)" from
Poly Haven, CC0 (photography Sergej Majboroda, sky edits Jarod Guest),
https://polyhaven.com/a/evening_road_01_puresky, graded with
`scripts/sky/grade.py` into `public/walk/sky-evening.jpg`.

To update a model: export the new .glb from Blender, then run
`node scripts/optimize-walk-models.mjs <exports-folder>` and commit
`public/walk/models/`.
