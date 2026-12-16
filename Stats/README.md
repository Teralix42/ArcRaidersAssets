# Combat stats

### ARC machines

Frame and part HP, armor, weak points, and damage resistance for 26 machines. Machine pages include part health rules, resistance groups, outgoing damage where configured, and source files. [ARC stats](ARC/)

### Damage against Raiders

- **[Weapons](Weapons/README.md#damage-against-raiders)** — Body damage, headshot multipliers, fire rate, and magazine size. Each weapon page has level changes, Amplified upgrades, falloff curves, and damage against ARC.
- **[Shields](Shields/)** — Shield strength, damage reduction, and run and sprint speed.

### Gadgets and consumables

| Item | Configured stats |
| --- | --- |
| Flame Spray | 1.3 fire damage per 0.1 s tick. Durability drains at 5% per second while firing. [Damage](Sources/PioneerGame/Content/Pioneer/Items/Gadgets/SprayCan_Fire/GE_SprayCan_Fire.json) · [Durability](Sources/PioneerGame/Content/Pioneer/Items/Gadgets/SprayCan_Fire/DA_Item_SprayCan_Fire.json) |
| Firefly Burner | Ignites on impact. The thrown burner has a 0.4 s ignition delay and a 3 s explosion timer. [Game config](Sources/PioneerGame/Content/Pioneer/Items/Throwable/FireflyPart_01/BP_WItem_Salvage_Hornetflamethrower_Part.json) |
| Adrenaline Shot | Usable at full stamina. Effect stacks are capped at one. [Item](Sources/PioneerGame/Content/Pioneer/Items/_GENERATED_/SimpleConsumable/AdrenalinShot/BP_Item_AdrenalinShot.json) · [Effect](Sources/PioneerGame/Content/Pioneer/Items/_GENERATED_/SimpleConsumable/AdrenalinShot/GE_AdrenalinShot.json) |

Cooked source configs were refreshed from Steam changelist `1474595` (store update 2.9.0). Hydra now has 900 frame HP and Firefly has less shield HP. Queen and Matriarch now use Sturdy resistance for the body. Turbine no longer lists the four duct parts. The inspection models and renders predate these changes. [Extracted game files](Sources/PioneerGame/)

Inherited script defaults and damage formulas retain their verified `CL1438640` provenance. The current client’s script-cache wrapper is not decoded by the existing tools. [Source snapshot coverage](Sources/README.md)
