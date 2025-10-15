// Moved from header.html <script>
(async function () {
  // const response = {
  //   "mainNav": [
  //     {
  //       "title": "Products",
  //       "layout": "mega",
  //       "items": [
  //         {
  //           "title": "Fans",
  //           "icon": "https://subhaje.github.io/header-template/imgs/Fans.png",
  //           "url": "https://www.greenheck.com/products/fans",
  //           "items": [
  //             {
  //               "title": "Roof Exhaust",
  //               "url": "https://www.greenheck.com/products/fans/roof-exhaust"
  //             },
  //             {
  //               "title": "Roof Supply",
  //               "url": "https://www.greenheck.com/products/fans/roof-supply"
  //             },
  //             {
  //               "title": "Wall Mounted",
  //               "url": "https://www.greenheck.com/products/fans/wall-mounted"
  //             },
  //             {
  //               "title": "Ceiling Exhaust",
  //               "url": "https://www.greenheck.com/products/fans/ceiling-exhaust"
  //             },
  //             { "title": "Inline", "url": "https://www.greenheck.com/products/fans/inline" },
  //             { "title": "Blowers", "url": "https://www.greenheck.com/products/fans/blowers" },
  //             { "title": "Gravity", "url": "https://www.greenheck.com/products/fans/gravity" },
  //             {
  //               "title": "Overhead HVLS",
  //               "url": "https://www.greenheck.com/products/fans/overhead-hvls"
  //             },
  //             { "title": "Plenums", "url": "https://www.greenheck.com/products/fans/plenums" },
  //             {
  //               "title": "Fume Exhaust",
  //               "url": "https://www.greenheck.com/products/fans/fume-exhaust"
  //             },
  //             {
  //               "title": "Directional Destratification",
  //               "url": "https://www.greenheck.com/products/fans/directional-destratification"
  //             },
  //             {
  //               "title": "Laboratory Exhaust",
  //               "url": "https://www.greenheck.com/products/fans/laboratory-exhaust"
  //             },
  //             { "title": "Arrays", "url": "https://www.greenheck.com/products/fans/arrays" },
  //             {
  //               "title": "Circulators",
  //               "url": "https://www.greenheck.com/products/fans/circulators"
  //             },
  //             {
  //               "title": "Condenser",
  //               "url": "https://www.greenheck.com/products/fans/condenser"
  //             }
  //           ]
  //         },
  //         {
  //           "title": "Dampers",
  //           "icon": "https://subhaje.github.io/header-template/imgs/Dampers.png",
  //           "url": "https://www.greenheck.com/products/dampers",
  //           "items": [
  //             {
  //               "title": "Control Dampers",
  //               "url": "https://www.greenheck.com/products/dampers/control-dampers"
  //             },
  //             {
  //               "title": "Backdraft Dampers",
  //               "url": "https://www.greenheck.com/products/dampers/backdraft-dampers"
  //             },
  //             {
  //               "title": "Industrial Dampers",
  //               "url": "https://www.greenheck.com/products/dampers/industrial-dampers"
  //             },
  //             {
  //               "title": "Fire Dampers",
  //               "url": "https://www.greenheck.com/products/dampers/fire-dampers"
  //             },
  //             {
  //               "title": "Smoke Dampers",
  //               "url": "https://www.greenheck.com/products/dampers/smoke-dampers"
  //             },
  //             {
  //               "title": "Combination Fire/Smoke Dampers",
  //               "url": "https://www.greenheck.com/products/dampers/combination-fire-smoke-dampers"
  //             },
  //             {
  //               "title": "Ceiling Radiation Dampers",
  //               "url": "https://www.greenheck.com/products/dampers/ceiling-radiation-dampers"
  //             },
  //             {
  //               "title": "Corridor Dampers",
  //               "url": "https://www.greenheck.com/products/dampers/corridor-dampers"
  //             },
  //             {
  //               "title": "Heavy Duty Dampers",
  //               "url": "https://www.greenheck.com/products/dampers/heavy-duty-dampers"
  //             },
  //             {
  //               "title": "Blast Dampers",
  //               "url": "https://www.greenheck.com/products/dampers/blast-dampers"
  //             },
  //             {
  //               "title": "Tunnel Dampers",
  //               "url": "https://www.greenheck.com/products/dampers/tunnel-dampers"
  //             },
  //             {
  //               "title": "Marine Dampers",
  //               "url": "https://www.greenheck.com/products/dampers/marine-dampers"
  //             },
  //             {
  //               "title": "Specialty Dampers",
  //               "url": "https://www.greenheck.com/products/dampers/specialty-dampers"
  //             },
  //             {
  //               "title": "Custom Dampers",
  //               "url": "https://www.greenheck.com/products/dampers/custom-dampers"
  //             }
  //           ]
  //         },
  //         {
  //           "title": "Louvers",
  //           "icon": "https://subhaje.github.io/header-template/imgs/Louvers.png",
  //           "url": "https://www.greenheck.com/products/louvers",
  //           "items": [
  //             {
  //               "title": "Stationary Louvers",
  //               "url": "https://www.greenheck.com/products/louvers/stationary-louvers"
  //             },
  //             {
  //               "title": "Adjustable Louvers",
  //               "url": "https://www.greenheck.com/products/louvers/adjustable-louvers"
  //             },
  //             {
  //               "title": "Combination Louvers",
  //               "url": "https://www.greenheck.com/products/louvers/combination-louvers"
  //             },
  //             {
  //               "title": "Wind-Driven Rain Louvers",
  //               "url": "https://www.greenheck.com/products/louvers/wind-driven-rain-louvers"
  //             },
  //             {
  //               "title": "Hurricane Louvers",
  //               "url": "https://www.greenheck.com/products/louvers/hurricane-louvers"
  //             },
  //             {
  //               "title": "Acoustic Louvers",
  //               "url": "https://www.greenheck.com/products/louvers/acoustic-louvers"
  //             },
  //             {
  //               "title": "Equipment Screens",
  //               "url": "https://www.greenheck.com/products/louvers/equipment-screens"
  //             },
  //             {
  //               "title": "Penthouses",
  //               "url": "https://www.greenheck.com/products/louvers/penthouses"
  //             },
  //             {
  //               "title": "Sand Louvers",
  //               "url": "https://www.greenheck.com/products/louvers/sand-louvers"
  //             },
  //             {
  //               "title": "Specialty Louvers",
  //               "url": "https://www.greenheck.com/products/louvers/specialty-louvers"
  //             },
  //             {
  //               "title": "Custom Louvers",
  //               "url": "https://www.greenheck.com/products/louvers/custom-louvers"
  //             }
  //           ]
  //         },
  //         {
  //           "title": "Grilles, Registers & Diffusers",
  //           "icon": "https://subhaje.github.io/header-template/imgs/GrillesRegistersDiffusers.png",
  //           "url": "https://www.greenheck.com/products/grilles-registers-diffusers",
  //           "items": [
  //             {
  //               "title": "Supply Grilles",
  //               "url": "https://www.greenheck.com/products/grilles-registers-diffusers/supply-grilles"
  //             },
  //             {
  //               "title": "Return Grilles",
  //               "url": "https://www.greenheck.com/products/grilles-registers-diffusers/return-grilles"
  //             },
  //             {
  //               "title": "Linear Grilles",
  //               "url": "https://www.greenheck.com/products/grilles-registers-diffusers/linear-grilles"
  //             },
  //             {
  //               "title": "Security Grilles",
  //               "url": "https://www.greenheck.com/products/grilles-registers-diffusers/security-grilles"
  //             },
  //             {
  //               "title": "Ceiling Diffusers",
  //               "url": "https://www.greenheck.com/products/grilles-registers-diffusers/ceiling-diffusers"
  //             },
  //             {
  //               "title": "Linear Diffusers",
  //               "url": "https://www.greenheck.com/products/grilles-registers-diffusers/linear-diffusers"
  //             },
  //             {
  //               "title": "High Performance Diffusers",
  //               "url": "https://www.greenheck.com/products/grilles-registers-diffusers/high-performance-diffusers"
  //             },
  //             {
  //               "title": "Displacement Diffusers",
  //               "url": "https://www.greenheck.com/products/grilles-registers-diffusers/displacement-diffusers"
  //             },
  //             {
  //               "title": "Nozzle Diffusers",
  //               "url": "https://www.greenheck.com/products/grilles-registers-diffusers/nozzle-diffusers"
  //             },
  //             {
  //               "title": "Custom Grilles & Diffusers",
  //               "url": "https://www.greenheck.com/products/grilles-registers-diffusers/custom-grilles-diffusers"
  //             }
  //           ]
  //         },
  //         {
  //           "title": "Air Terminal Units",
  //           "icon": "https://subhaje.github.io/header-template/imgs/AirTerminalUnits.png",
  //           "url": "https://www.greenheck.com/products/air-terminal-units",
  //           "items": [
  //             {
  //               "title": "Single Duct Terminal Units",
  //               "url": "https://www.greenheck.com/products/air-terminal-units/single-duct-terminal-units"
  //             },
  //             {
  //               "title": "Fan-Powered Terminal Units",
  //               "url": "https://www.greenheck.com/products/air-terminal-units/fan-powered-terminal-units"
  //             },
  //             {
  //               "title": "Dual Duct Terminal Units",
  //               "url": "https://www.greenheck.com/products/air-terminal-units/dual-duct-terminal-units"
  //             },
  //             {
  //               "title": "Retrofit Terminal Units",
  //               "url": "https://www.greenheck.com/products/air-terminal-units/retrofit-terminal-units"
  //             },
  //             {
  //               "title": "Chilled Beams",
  //               "url": "https://www.greenheck.com/products/air-terminal-units/chilled-beams"
  //             },
  //             {
  //               "title": "VAV Diffusers",
  //               "url": "https://www.greenheck.com/products/air-terminal-units/vav-diffusers"
  //             },
  //             {
  //               "title": "Terminal Unit Controls",
  //               "url": "https://www.greenheck.com/products/air-terminal-units/terminal-unit-controls"
  //             },
  //             {
  //               "title": "Sound Attenuators",
  //               "url": "https://www.greenheck.com/products/air-terminal-units/sound-attenuators"
  //             },
  //             {
  //               "title": "Bypass Terminal Units",
  //               "url": "https://www.greenheck.com/products/air-terminal-units/bypass-terminal-units"
  //             },
  //             {
  //               "title": "Flow Measuring Stations",
  //               "url": "https://www.greenheck.com/products/air-terminal-units/flow-measuring-stations"
  //             },
  //             {
  //               "title": "Induction Terminal Units",
  //               "url": "https://www.greenheck.com/products/air-terminal-units/induction-terminal-units"
  //             },
  //             {
  //               "title": "Custom Terminal Units",
  //               "url": "https://www.greenheck.com/products/air-terminal-units/custom-terminal-units"
  //             },
  //             {
  //               "title": "Terminal Unit Accessories",
  //               "url": "https://www.greenheck.com/products/air-terminal-units/terminal-unit-accessories"
  //             },
  //             {
  //               "title": "Pressure Independent Control Valves",
  //               "url": "https://www.greenheck.com/products/air-terminal-units/pressure-independent-control-valves"
  //             }
  //           ]
  //         },
  //         {
  //           "title": "Energy Recovery",
  //           "icon": "https://subhaje.github.io/header-template/imgs/EnergyRecovery.png",
  //           "url": "https://www.greenheck.com/products/energy-recovery",
  //           "items": [
  //             {
  //               "title": "Energy Recovery Ventilators",
  //               "url": "https://www.greenheck.com/products/energy-recovery/energy-recovery-ventilators"
  //             },
  //             {
  //               "title": "Enthalpy Wheels",
  //               "url": "https://www.greenheck.com/products/energy-recovery/enthalpy-wheels"
  //             },
  //             {
  //               "title": "Fixed Plate Exchangers",
  //               "url": "https://www.greenheck.com/products/energy-recovery/fixed-plate-exchangers"
  //             },
  //             {
  //               "title": "Heat Pipes",
  //               "url": "https://www.greenheck.com/products/energy-recovery/heat-pipes"
  //             },
  //             {
  //               "title": "Run-Around Loops",
  //               "url": "https://www.greenheck.com/products/energy-recovery/run-around-loops"
  //             },
  //             {
  //               "title": "Packaged Energy Recovery Units",
  //               "url": "https://www.greenheck.com/products/energy-recovery/packaged-energy-recovery-units"
  //             },
  //             {
  //               "title": "Indoor Energy Recovery Units",
  //               "url": "https://www.greenheck.com/products/energy-recovery/indoor-energy-recovery-units"
  //             },
  //             {
  //               "title": "Heat Recovery Coils",
  //               "url": "https://www.greenheck.com/products/energy-recovery/heat-recovery-coils"
  //             },
  //             {
  //               "title": "Energy Recovery Controls",
  //               "url": "https://www.greenheck.com/products/energy-recovery/energy-recovery-controls"
  //             },
  //             {
  //               "title": "Desiccant Dehumidification",
  //               "url": "https://www.greenheck.com/products/energy-recovery/desiccant-dehumidification"
  //             },
  //             {
  //               "title": "Energy Recovery Accessories",
  //               "url": "https://www.greenheck.com/products/energy-recovery/energy-recovery-accessories"
  //             },
  //             {
  //               "title": "Custom Energy Recovery Solutions",
  //               "url": "https://www.greenheck.com/products/energy-recovery/custom-energy-recovery-solutions"
  //             },
  //             {
  //               "title": "High Efficiency Filtration",
  //               "url": "https://www.greenheck.com/products/energy-recovery/high-efficiency-filtration"
  //             },
  //             {
  //               "title": "Heat Recovery Chillers",
  //               "url": "https://www.greenheck.com/products/energy-recovery/heat-recovery-chillers"
  //             }
  //           ]
  //         },
  //         {
  //           "title": "100% Outdoor Air",
  //           "icon": "https://subhaje.github.io/header-template/imgs/100OutdoorAir.png",
  //           "url": "https://www.greenheck.com/products/100-outdoor-air",
  //           "items": [
  //             {
  //               "title": "Dedicated Outdoor Air Systems (DOAS)",
  //               "url": "https://www.greenheck.com/products/100-outdoor-air/dedicated-outdoor-air-systems"
  //             },
  //             {
  //               "title": "Make-Up Air Units",
  //               "url": "https://www.greenheck.com/products/100-outdoor-air/make-up-air-units"
  //             },
  //             {
  //               "title": "Packaged Outdoor Air Systems",
  //               "url": "https://www.greenheck.com/products/100-outdoor-air/packaged-outdoor-air-systems"
  //             },
  //             {
  //               "title": "High Efficiency Filtration",
  //               "url": "https://www.greenheck.com/products/100-outdoor-air/high-efficiency-filtration"
  //             },
  //             {
  //               "title": "Outdoor Air Preconditioning",
  //               "url": "https://www.greenheck.com/products/100-outdoor-air/outdoor-air-preconditioning"
  //             },
  //             {
  //               "title": "Variable Air Volume Systems",
  //               "url": "https://www.greenheck.com/products/100-outdoor-air/variable-air-volume-systems"
  //             },
  //             {
  //               "title": "Single Zone Systems",
  //               "url": "https://www.greenheck.com/products/100-outdoor-air/single-zone-systems"
  //             },
  //             {
  //               "title": "Constant Volume Systems",
  //               "url": "https://www.greenheck.com/products/100-outdoor-air/constant-volume-systems"
  //             },
  //             {
  //               "title": "Indirect/Direct Evaporative Cooling",
  //               "url": "https://www.greenheck.com/products/100-outdoor-air/indirect-direct-evaporative-cooling"
  //             },
  //             {
  //               "title": "Dehumidification Systems",
  //               "url": "https://www.greenheck.com/products/100-outdoor-air/dehumidification-systems"
  //             },
  //             {
  //               "title": "Indoor Air Quality Monitors",
  //               "url": "https://www.greenheck.com/products/100-outdoor-air/indoor-air-quality-monitors"
  //             },
  //             {
  //               "title": "Fresh Air Controls",
  //               "url": "https://www.greenheck.com/products/100-outdoor-air/fresh-air-controls"
  //             },
  //             {
  //               "title": "Outdoor Air Measurement",
  //               "url": "https://www.greenheck.com/products/100-outdoor-air/outdoor-air-measurement"
  //             },
  //             {
  //               "title": "Custom Outdoor Air Systems",
  //               "url": "https://www.greenheck.com/products/100-outdoor-air/custom-outdoor-air-systems"
  //             },
  //             {
  //               "title": "Ventilation Rate Procedures",
  //               "url": "https://www.greenheck.com/products/100-outdoor-air/ventilation-rate-procedures"
  //             }
  //           ]
  //         },
  //         {
  //           "title": "Rooftop Units",
  //           "icon": "https://subhaje.github.io/header-template/imgs/RooftopUnits.png",
  //           "url": "https://www.greenheck.com/products/rooftop-units",
  //           "items": [
  //             {
  //               "title": "Packaged Rooftop Units",
  //               "url": "https://www.greenheck.com/products/rooftop-units/packaged-rooftop-units"
  //             },
  //             {
  //               "title": "Split System Rooftop Units",
  //               "url": "https://www.greenheck.com/products/rooftop-units/split-system-rooftop-units"
  //             },
  //             {
  //               "title": "VAV Rooftop Units",
  //               "url": "https://www.greenheck.com/products/rooftop-units/vav-rooftop-units"
  //             },
  //             {
  //               "title": "Single Zone Rooftop Units",
  //               "url": "https://www.greenheck.com/products/rooftop-units/single-zone-rooftop-units"
  //             },
  //             {
  //               "title": "High Efficiency Rooftop Units",
  //               "url": "https://www.greenheck.com/products/rooftop-units/high-efficiency-rooftop-units"
  //             },
  //             {
  //               "title": "Heat Pump Rooftop Units",
  //               "url": "https://www.greenheck.com/products/rooftop-units/heat-pump-rooftop-units"
  //             },
  //             {
  //               "title": "Gas/Electric Rooftop Units",
  //               "url": "https://www.greenheck.com/products/rooftop-units/gas-electric-rooftop-units"
  //             },
  //             {
  //               "title": "Electric/Electric Rooftop Units",
  //               "url": "https://www.greenheck.com/products/rooftop-units/electric-electric-rooftop-units"
  //             },
  //             {
  //               "title": "Makeup Air Rooftop Units",
  //               "url": "https://www.greenheck.com/products/rooftop-units/makeup-air-rooftop-units"
  //             },
  //             {
  //               "title": "Custom Rooftop Units",
  //               "url": "https://www.greenheck.com/products/rooftop-units/custom-rooftop-units"
  //             },
  //             {
  //               "title": "Rooftop Unit Controls",
  //               "url": "https://www.greenheck.com/products/rooftop-units/rooftop-unit-controls"
  //             },
  //             {
  //               "title": "Rooftop Unit Accessories",
  //               "url": "https://www.greenheck.com/products/rooftop-units/rooftop-unit-accessories"
  //             },
  //             {
  //               "title": "Rooftop Unit Curbs",
  //               "url": "https://www.greenheck.com/products/rooftop-units/rooftop-unit-curbs"
  //             },
  //             {
  //               "title": "Economizer Packages",
  //               "url": "https://www.greenheck.com/products/rooftop-units/economizer-packages"
  //             },
  //             {
  //               "title": "Rooftop Unit Service",
  //               "url": "https://www.greenheck.com/products/rooftop-units/rooftop-unit-service"
  //             }
  //           ]
  //         },
  //         {
  //           "title": "Tampered Ventilation",
  //           "icon": "https://subhaje.github.io/header-template/imgs/TamperedVentilation.png",
  //           "url": "https://www.greenheck.com/products/tampered-ventilation",
  //           "items": [
  //             {
  //               "title": "Direct-Fired Makeup Air Units",
  //               "url": "https://www.greenheck.com/products/tampered-ventilation/direct-fired-makeup-air-units"
  //             },
  //             {
  //               "title": "Indirect-Fired Makeup Air Units",
  //               "url": "https://www.greenheck.com/products/tampered-ventilation/indirect-fired-makeup-air-units"
  //             },
  //             {
  //               "title": "Gas-Fired Heating Units",
  //               "url": "https://www.greenheck.com/products/tampered-ventilation/gas-fired-heating-units"
  //             },
  //             {
  //               "title": "Electric Heating Units",
  //               "url": "https://www.greenheck.com/products/tampered-ventilation/electric-heating-units"
  //             },
  //             {
  //               "title": "Hot Water Heating Units",
  //               "url": "https://www.greenheck.com/products/tampered-ventilation/hot-water-heating-units"
  //             },
  //             {
  //               "title": "Steam Heating Units",
  //               "url": "https://www.greenheck.com/products/tampered-ventilation/steam-heating-units"
  //             },
  //             {
  //               "title": "Cooling Coils",
  //               "url": "https://www.greenheck.com/products/tampered-ventilation/cooling-coils"
  //             },
  //             {
  //               "title": "Recirculation Units",
  //               "url": "https://www.greenheck.com/products/tampered-ventilation/recirculation-units"
  //             },
  //             {
  //               "title": "Variable Volume Units",
  //               "url": "https://www.greenheck.com/products/tampered-ventilation/variable-volume-units"
  //             },
  //             {
  //               "title": "Packaged DX Units",
  //               "url": "https://www.greenheck.com/products/tampered-ventilation/packaged-dx-units"
  //             },
  //             {
  //               "title": "Heat Recovery Units",
  //               "url": "https://www.greenheck.com/products/tampered-ventilation/heat-recovery-units"
  //             },
  //             {
  //               "title": "Filtered Supply Units",
  //               "url": "https://www.greenheck.com/products/tampered-ventilation/filtered-supply-units"
  //             },
  //             {
  //               "title": "Ventilation Controls",
  //               "url": "https://www.greenheck.com/products/tampered-ventilation/ventilation-controls"
  //             },
  //             {
  //               "title": "Custom Tempered Ventilation",
  //               "url": "https://www.greenheck.com/products/tampered-ventilation/custom-tempered-ventilation"
  //             },
  //             {
  //               "title": "Kitchen Ventilation Systems",
  //               "url": "https://www.greenheck.com/products/tampered-ventilation/kitchen-ventilation-systems"
  //             }
  //           ]
  //         },
  //         {
  //           "title": "Space Heating",
  //           "icon": "https://subhaje.github.io/header-template/imgs/SpaceHeating.png",
  //           "url": "https://www.greenheck.com/products/space-heating",
  //           "items": [
  //             {
  //               "title": "Unit Heaters",
  //               "url": "https://www.greenheck.com/products/space-heating/unit-heaters"
  //             },
  //             {
  //               "title": "Cabinet Unit Heaters",
  //               "url": "https://www.greenheck.com/products/space-heating/cabinet-unit-heaters"
  //             },
  //             {
  //               "title": "Duct Furnaces",
  //               "url": "https://www.greenheck.com/products/space-heating/duct-furnaces"
  //             },
  //             {
  //               "title": "Infrared Heaters",
  //               "url": "https://www.greenheck.com/products/space-heating/infrared-heaters"
  //             },
  //             {
  //               "title": "Door Heaters",
  //               "url": "https://www.greenheck.com/products/space-heating/door-heaters"
  //             },
  //             {
  //               "title": "Air Curtains",
  //               "url": "https://www.greenheck.com/products/space-heating/air-curtains"
  //             },
  //             {
  //               "title": "Radiant Heating",
  //               "url": "https://www.greenheck.com/products/space-heating/radiant-heating"
  //             },
  //             {
  //               "title": "Electric Heaters",
  //               "url": "https://www.greenheck.com/products/space-heating/electric-heaters"
  //             },
  //             {
  //               "title": "Gas-Fired Heaters",
  //               "url": "https://www.greenheck.com/products/space-heating/gas-fired-heaters"
  //             },
  //             {
  //               "title": "Hot Water Heaters",
  //               "url": "https://www.greenheck.com/products/space-heating/hot-water-heaters"
  //             },
  //             {
  //               "title": "Steam Heaters",
  //               "url": "https://www.greenheck.com/products/space-heating/steam-heaters"
  //             },
  //             {
  //               "title": "Heat Pumps",
  //               "url": "https://www.greenheck.com/products/space-heating/heat-pumps"
  //             },
  //             {
  //               "title": "Custom Heating Solutions",
  //               "url": "https://www.greenheck.com/products/space-heating/custom-heating-solutions"
  //             },
  //             {
  //               "title": "Heating Controls",
  //               "url": "https://www.greenheck.com/products/space-heating/heating-controls"
  //             },
  //             {
  //               "title": "Heating Accessories",
  //               "url": "https://www.greenheck.com/products/space-heating/heating-accessories"
  //             }
  //           ]
  //         },
  //         {
  //           "title": "Airflow Measurement",
  //           "icon": "https://subhaje.github.io/header-template/imgs/AirflowMeasurement.png",
  //           "url": "https://www.greenheck.com/products/airflow-measurement",
  //           "items": [
  //             {
  //               "title": "Airflow Measuring Stations",
  //               "url": "https://www.greenheck.com/products/airflow-measurement/airflow-measuring-stations"
  //             },
  //             {
  //               "title": "Thermal Dispersion Sensors",
  //               "url": "https://www.greenheck.com/products/airflow-measurement/thermal-dispersion-sensors"
  //             },
  //             {
  //               "title": "Vortex Shedding Sensors",
  //               "url": "https://www.greenheck.com/products/airflow-measurement/vortex-shedding-sensors"
  //             },
  //             {
  //               "title": "Hot Wire Anemometers",
  //               "url": "https://www.greenheck.com/products/airflow-measurement/hot-wire-anemometers"
  //             },
  //             {
  //               "title": "Pitot Arrays",
  //               "url": "https://www.greenheck.com/products/airflow-measurement/pitot-arrays"
  //             },
  //             {
  //               "title": "Differential Pressure Sensors",
  //               "url": "https://www.greenheck.com/products/airflow-measurement/differential-pressure-sensors"
  //             },
  //             {
  //               "title": "Outdoor Airflow Measurement",
  //               "url": "https://www.greenheck.com/products/airflow-measurement/outdoor-airflow-measurement"
  //             },
  //             {
  //               "title": "Indoor Airflow Measurement",
  //               "url": "https://www.greenheck.com/products/airflow-measurement/indoor-airflow-measurement"
  //             },
  //             {
  //               "title": "Duct Mounted Airflow Sensors",
  //               "url": "https://www.greenheck.com/products/airflow-measurement/duct-mounted-airflow-sensors"
  //             },
  //             {
  //               "title": "Fan Inlet Sensors",
  //               "url": "https://www.greenheck.com/products/airflow-measurement/fan-inlet-sensors"
  //             },
  //             {
  //               "title": "Damper Mounted Airflow Sensors",
  //               "url": "https://www.greenheck.com/products/airflow-measurement/damper-mounted-airflow-sensors"
  //             },
  //             {
  //               "title": "Terminal Unit Sensors",
  //               "url": "https://www.greenheck.com/products/airflow-measurement/terminal-unit-sensors"
  //             },
  //             {
  //               "title": "Airflow Measurement Controls",
  //               "url": "https://www.greenheck.com/products/airflow-measurement/airflow-measurement-controls"
  //             },
  //             {
  //               "title": "Calibration Services",
  //               "url": "https://www.greenheck.com/products/airflow-measurement/calibration-services"
  //             },
  //             {
  //               "title": "Custom Measurement Solutions",
  //               "url": "https://www.greenheck.com/products/airflow-measurement/custom-measurement-solutions"
  //             }
  //           ]
  //         },
  //         {
  //           "title": "Healthcare, Laboratories & Cleanrooms",
  //           "icon": "https://subhaje.github.io/header-template/imgs/HealthcareLaboratoriesCleanrooms.png",
  //           "url": "https://www.greenheck.com/products/healthcare-laboratories-cleanrooms",
  //           "items": [
  //             {
  //               "title": "Isolation Room Systems",
  //               "url": "https://www.greenheck.com/products/healthcare-laboratories-cleanrooms/isolation-room-systems"
  //             },
  //             {
  //               "title": "Operating Room Systems",
  //               "url": "https://www.greenheck.com/products/healthcare-laboratories-cleanrooms/operating-room-systems"
  //             },
  //             {
  //               "title": "Laboratory Exhaust Systems",
  //               "url": "https://www.greenheck.com/products/healthcare-laboratories-cleanrooms/laboratory-exhaust-systems"
  //             },
  //             {
  //               "title": "Fume Hood Controls",
  //               "url": "https://www.greenheck.com/products/healthcare-laboratories-cleanrooms/fume-hood-controls"
  //             },
  //             {
  //               "title": "Cleanroom Systems",
  //               "url": "https://www.greenheck.com/products/healthcare-laboratories-cleanrooms/cleanroom-systems"
  //             },
  //             {
  //               "title": "HEPA Filtration Units",
  //               "url": "https://www.greenheck.com/products/healthcare-laboratories-cleanrooms/hepa-filtration-units"
  //             },
  //             {
  //               "title": "Laminar Flow Systems",
  //               "url": "https://www.greenheck.com/products/healthcare-laboratories-cleanrooms/laminar-flow-systems"
  //             },
  //             {
  //               "title": "Pressurization Controls",
  //               "url": "https://www.greenheck.com/products/healthcare-laboratories-cleanrooms/pressurization-controls"
  //             },
  //             {
  //               "title": "Air Quality Monitoring",
  //               "url": "https://www.greenheck.com/products/healthcare-laboratories-cleanrooms/air-quality-monitoring"
  //             },
  //             {
  //               "title": "Room Pressure Monitors",
  //               "url": "https://www.greenheck.com/products/healthcare-laboratories-cleanrooms/room-pressure-monitors"
  //             },
  //             {
  //               "title": "Biological Safety Solutions",
  //               "url": "https://www.greenheck.com/products/healthcare-laboratories-cleanrooms/biological-safety-solutions"
  //             },
  //             {
  //               "title": "Pharmaceutical Applications",
  //               "url": "https://www.greenheck.com/products/healthcare-laboratories-cleanrooms/pharmaceutical-applications"
  //             },
  //             {
  //               "title": "Critical Environment Controls",
  //               "url": "https://www.greenheck.com/products/healthcare-laboratories-cleanrooms/critical-environment-controls"
  //             },
  //             {
  //               "title": "Containment Systems",
  //               "url": "https://www.greenheck.com/products/healthcare-laboratories-cleanrooms/containment-systems"
  //             },
  //             {
  //               "title": "Custom Healthcare Solutions",
  //               "url": "https://www.greenheck.com/products/healthcare-laboratories-cleanrooms/custom-healthcare-solutions"
  //             }
  //           ]
  //         },
  //         {
  //           "title": "Accessories & Complimentary Products",
  //           "icon": "https://subhaje.github.io/header-template/imgs/AccessoriesComplimentaryProducts.png",
  //           "url": "https://www.greenheck.com/products/accessories-complimentary-products",
  //           "items": [
  //             {
  //               "title": "Roof Curbs",
  //               "url": "https://www.greenheck.com/products/accessories-complimentary-products/roof-curbs"
  //             },
  //             {
  //               "title": "Isolation Bases",
  //               "url": "https://www.greenheck.com/products/accessories-complimentary-products/isolation-bases"
  //             },
  //             {
  //               "title": "Gravity Ventilators",
  //               "url": "https://www.greenheck.com/products/accessories-complimentary-products/gravity-ventilators"
  //             },
  //             {
  //               "title": "Mounting Systems",
  //               "url": "https://www.greenheck.com/products/accessories-complimentary-products/mounting-systems"
  //             },
  //             {
  //               "title": "Weather Hoods",
  //               "url": "https://www.greenheck.com/products/accessories-complimentary-products/weather-hoods"
  //             },
  //             {
  //               "title": "Filters & Filter Housings",
  //               "url": "https://www.greenheck.com/products/accessories-complimentary-products/filters-filter-housings"
  //             },
  //             {
  //               "title": "Silencers & Sound Attenuators",
  //               "url": "https://www.greenheck.com/products/accessories-complimentary-products/silencers-sound-attenuators"
  //             },
  //             {
  //               "title": "Backdraft Dampers",
  //               "url": "https://www.greenheck.com/products/accessories-complimentary-products/backdraft-dampers"
  //             },
  //             {
  //               "title": "Control Dampers",
  //               "url": "https://www.greenheck.com/products/accessories-complimentary-products/control-dampers"
  //             },
  //             {
  //               "title": "Vibration Isolation",
  //               "url": "https://www.greenheck.com/products/accessories-complimentary-products/vibration-isolation"
  //             },
  //             {
  //               "title": "Duct Accessories",
  //               "url": "https://www.greenheck.com/products/accessories-complimentary-products/duct-accessories"
  //             },
  //             {
  //               "title": "Flex Connectors",
  //               "url": "https://www.greenheck.com/products/accessories-complimentary-products/flex-connectors"
  //             },
  //             {
  //               "title": "Control Systems",
  //               "url": "https://www.greenheck.com/products/accessories-complimentary-products/control-systems"
  //             },
  //             {
  //               "title": "Sensors & Monitoring",
  //               "url": "https://www.greenheck.com/products/accessories-complimentary-products/sensors-monitoring"
  //             },
  //             {
  //               "title": "Installation Hardware",
  //               "url": "https://www.greenheck.com/products/accessories-complimentary-products/installation-hardware"
  //             }
  //           ]
  //         }
  //       ]
  //     },
  //     {
  //       "title": "Building Type",
  //       "layout": "standard",
  //       "items": [
  //         { "title": "K-12 School", "url": "https://www.greenheck.com/building-type/k-12-school" },
  //         {
  //           "title": "Higher Education",
  //           "url": "https://www.greenheck.com/building-type/higher-education"
  //         },
  //         {
  //           "title": "Multi-Family",
  //           "url": "https://www.greenheck.com/building-type/multi-family"
  //         },
  //         {
  //           "title": "Healthcare Facility",
  //           "url": "https://www.greenheck.com/building-type/healthcare-facility"
  //         },
  //         {
  //           "title": "Manufacturing",
  //           "url": "https://www.greenheck.com/building-type/manufacturing"
  //         },
  //         { "title": "Laboratory", "url": "https://www.greenheck.com/building-type/laboratory" }
  //       ]
  //     },
  //     {
  //       "title": "Resources",
  //       "layout": "standard",
  //       "items": [
  //         {
  //           "title": "Resource Library",
  //           "url": "https://www.greenheck.com/resources/resource-library"
  //         },
  //         { "title": "Catalogs", "url": "https://www.greenheck.com/resources/catalogs" },
  //         {
  //           "title": "Specifications",
  //           "url": "https://www.greenheck.com/resources/specifications"
  //         },
  //         { "title": "Videos", "url": "https://www.greenheck.com/resources/videos" },
  //         {
  //           "title": "Installation Manuals",
  //           "url": "https://www.greenheck.com/resources/installation-manuals"
  //         },
  //         {
  //           "title": "Application Articles",
  //           "url": "https://www.greenheck.com/resources/application-articles"
  //         },
  //         { "title": "Blog", "url": "https://www.greenheck.com/resources/blog" },
  //         { "title": "Case Studies", "url": "https://www.greenheck.com/resources/case-studies" },
  //         { "title": "Software", "url": "https://www.greenheck.com/resources/software" }
  //       ]
  //     },
  //     {
  //       "title": "Education",
  //       "layout": "standard",
  //       "items": [
  //         {
  //           "title": "HVAC University",
  //           "url": "https://www.greenheck.com/education/hvac-university"
  //         },
  //         {
  //           "title": "Online Training",
  //           "url": "https://www.greenheck.com/education/online-training"
  //         }
  //       ]
  //     },
  //     {
  //       "title": "Support",
  //       "layout": "standard",
  //       "items": [
  //         {
  //           "title": "Pre-Construction",
  //           "url": "https://www.greenheck.com/support/pre-construction"
  //         },
  //         {
  //           "title": "Post-Construction",
  //           "url": "https://www.greenheck.com/support/post-construction"
  //         },
  //         { "title": "Contact Us", "url": "https://www.greenheck.com/support/contact-us" }
  //       ]
  //     }
  //   ]
  // }
  
  // Navigation data
  const response = await fetch('header-data.json');
  const navigationData = await response.json();

  // MenuBuilder class
  class MenuBuilder {
    constructor(data) {
      this.data = data;
    }

    createMainNav() {
      const navList = document.createElement('ul');
      navList.className = 'site-header__nav-list';

      this.data.mainNav.forEach(item => {
        debugger
        const navItem = this.createNavItem(item);
        navList.appendChild(navItem);
      });

      return navList;
    }

    createNavItem(item) {
      const li = document.createElement('li');
      li.className = 'site-header__nav-item';

      const link = document.createElement('a');
      link.href = '#';
      link.className = 'site-header__nav-link';
      link.textContent = item.title;
      li.appendChild(link);

      const hasChildren = Array.isArray(item.items) && item.items.length > 0;
      if (hasChildren && (item.layout === 'mega' || item.layout === 'standard')) {
        const dropdownMenu =
          item.layout === 'mega' ? this.createMegaMenu(item) : this.createStandardDropdown(item);
        li.appendChild(dropdownMenu);
      } else if (item.url) {
        link.href = item.url;
      }

      return li;
    }

    createStandardDropdown(item) {
      const dropdownMenu = document.createElement('div');
      dropdownMenu.className = 'dropdown-menu standard-dropdown';
      dropdownMenu.id = `dropdown-${item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

      const header = document.createElement('h2');
      header.className = 'dropdown-header';
      header.textContent = item.title;
      dropdownMenu.appendChild(header);

      const grid = document.createElement('div');
      grid.className = 'dropdown-grid standard-grid';

      // Group items by row
      const rows = item.items.reduce((acc, menuItem) => {
        const rowNum = menuItem.row || 1;
        if (!acc[rowNum]) acc[rowNum] = [];
        acc[rowNum].push(menuItem);
        return acc;
      }, {});

      // Create rows
      Object.keys(rows).forEach(rowNum => {
        const rowDiv = document.createElement('div');
        rowDiv.className = 'submenu-items-grid';

        rows[rowNum].forEach(menuItem => {
          const link = document.createElement('a');
          link.href = menuItem.url || '#';
          link.className = 'standard-item';
          link.textContent = menuItem.title;
          rowDiv.appendChild(link);
        });

        grid.appendChild(rowDiv);
      });

      dropdownMenu.appendChild(grid);
      return dropdownMenu;
    }

    createMegaMenu(item) {
      const dropdownMenu = document.createElement('div');
      dropdownMenu.className = 'dropdown-menu';
      dropdownMenu.id = `dropdown-${item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

      if (item.title === 'Products') {
        const title = document.createElement('h2');
        title.className = 'h2_products';
        title.textContent = item.title;
        dropdownMenu.appendChild(title);

        const grid = document.createElement('div');
        grid.className = 'dropdown-grid';

        item.items.forEach(product => {
          const productLink = this.createProductItem(product);
          grid.appendChild(productLink);

          // Create the submenu and append it directly to the dropdown
          if (product.items) {
            const submenu = this.createSubmenu(product);
            dropdownMenu.appendChild(submenu);
          }
        });

        dropdownMenu.appendChild(grid);
      }

      return dropdownMenu;
    }

    createProductItem(product) {
      const link = document.createElement('a');
      link.className = 'dropdown-item';
      const hasChildren = Array.isArray(product.items) && product.items.length > 0;
      if (hasChildren) {
        // Create a unique identifier for each submenu based on product title
        const submenuId = `submenu-${product.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
        link.href = '#';
        link.setAttribute('data-submenu-trigger', '');
        link.setAttribute('data-submenu-target', `#${submenuId}`);
      } else {
        link.href = product.url || '#';
      }

      const img = document.createElement('img');
      img.src = product.icon;
      img.alt = product.title;
      img.className = 'dropdown-icon';

      const span = document.createElement('span');
      span.textContent = product.title;

      link.appendChild(img);
      link.appendChild(span);

      return link;
    }

    createSubmenu(product) {
      const submenu = document.createElement('div');
      submenu.id = `submenu-${product.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
      submenu.className = 'submenu';

      const content = document.createElement('div');
      content.className = 'submenu-content';

      const header = this.createSubmenuHeader(product);
      content.appendChild(header);

      if (product.items) {
        const itemsContainer = document.createElement('div');
        itemsContainer.className = 'submenu-items-grid';
        product.items.forEach(item => {
          const link = document.createElement('a');
          link.href = item.url;
          link.className = 'submenu-item';
          link.textContent = item.title;
          itemsContainer.appendChild(link);
        });
        content.appendChild(itemsContainer);
      }

      submenu.appendChild(content);
      return submenu;
    }

    createSubmenuHeader(product) {
      const header = document.createElement('div');
      header.className = 'submenu-header';

      const headerTop = document.createElement('div');
      headerTop.className = 'submenu-header-top';

      const backLink = document.createElement('a');
      backLink.className = 'submenu-back';
      const backIcon = document.createElement('span');
      backIcon.className = 'material-symbols-outlined';
      backIcon.textContent = 'arrow_back_ios';
      backLink.appendChild(backIcon);
      backLink.appendChild(document.createTextNode('Product Menu'));

      const closeIcon = document.createElement('span');
      closeIcon.className = 'submenu-close material-symbols-outlined';
      closeIcon.textContent = 'close';

      headerTop.appendChild(backLink);
      headerTop.appendChild(closeIcon);

      const headerBottom = document.createElement('div');
      headerBottom.className = 'submenu-header-bottom';

      const title = document.createElement('h2');
      title.className = 'submenu-title';
      title.textContent = product.title;

      headerBottom.appendChild(title);

      // Use product.url for View All link if present
      if (product.url) {
        const viewAllLink = document.createElement('a');
        viewAllLink.href = product.url;
        viewAllLink.className = 'submenu-view-all-link';
        viewAllLink.textContent = 'View All';
        viewAllLink.style.marginLeft = 'auto';
        headerBottom.appendChild(viewAllLink);
      }

      header.appendChild(headerTop);
      header.appendChild(headerBottom);

      return header;
    }

    createDropdown(item) {
      const dropdownMenu = document.createElement('div');
      dropdownMenu.className = 'dropdown-menu';
      dropdownMenu.id = `dropdown-${item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

      const grid = document.createElement('div');
      grid.className = 'dropdown-grid';

      item.items.forEach(itemText => {
        const link = document.createElement('a');
        link.href = '#';
        link.className = 'dropdown-item';
        link.textContent = itemText;
        grid.appendChild(link);
      });

      dropdownMenu.appendChild(grid);
      return dropdownMenu;
    }
  }

  // MenuState and MenuManager classes
  class MenuState {
    constructor() {
      this.activeDropdown = null;
      this.activeSubmenu = null;
      this.observers = [];
      this.pageMask = null;
      this.activeNavLink = null;
    }

    subscribe(observer) {
      this.observers.push(observer);
    }

    notify() {
      this.observers.forEach(observer => observer(this));
    }

    setActiveDropdown(dropdown, navLink) {
      // Reset previous active nav link
      if (this.activeNavLink && this.activeNavLink !== navLink) {
        this.activeNavLink.setAttribute('aria-expanded', 'false');
      }

      // Set new state
      this.activeDropdown = dropdown;
      this.activeNavLink = navLink;

      if (navLink) {
        navLink.setAttribute('aria-expanded', 'true');
      }

      this.toggleBodyScroll(true);
      this.togglePageMask(true);
      this.notify();
    }

    setActiveSubmenu(submenu) {
      this.activeSubmenu = submenu;
      if (submenu && this.activeDropdown) {
        // Show the selected submenu
        submenu.style.display = 'block';

        // Make sure the dropdown grid doesn't block pointer events
        const grid = this.activeDropdown.querySelector('.dropdown-grid');
        if (grid) {
          grid.style.pointerEvents = 'none';
        }

        // Make sure the dropdown stays fully opaque
        this.activeDropdown.style.opacity = '1';
      }
      this.notify();
    }

    closeAll() {
      this.activeDropdown = null;
      this.activeSubmenu = null;

      // Reset aria-expanded on all nav links
      document.querySelectorAll('.site-header__nav-link').forEach(link => {
        link.setAttribute('aria-expanded', 'false');
      });

      this.activeNavLink = null;

      document.querySelectorAll('.dropdown-menu').forEach(menu => {
        menu.classList.remove('active');
      });
      this.toggleBodyScroll(false);
      this.togglePageMask(false);
      this.notify();
    }

    toggleBodyScroll(disable) {
      if (disable) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    }

    togglePageMask(show) {
      if (!this.pageMask) {
        this.pageMask = document.createElement('div');
        this.pageMask.className = 'page-mask';
        document.body.appendChild(this.pageMask);

        this.pageMask.addEventListener('click', () => {
          this.closeAll();
        });
      }

      this.pageMask.style.display = show ? 'block' : 'none';
    }

    closeSubmenuOnly() {
      // Close only the active submenu, keep the dropdown open
      this.activeSubmenu = null;

      // Restore dropdown grid visibility
      if (this.activeDropdown) {
        const grid = this.activeDropdown.querySelector('.dropdown-grid');
        if (grid) {
          grid.style.pointerEvents = 'auto';
          grid.style.visibility = 'visible';
          grid.style.display = 'flex';
        }
      }

      this.notify();
    }
  }

  class MenuStrategy {
    handleMenuClick(menuState, dropdown) {
      const grid = dropdown.querySelector('.dropdown-grid');
      if (grid) {
        grid.style.display = 'flex';
        grid.style.visibility = 'visible';
        grid.style.pointerEvents = 'auto';
      }
      dropdown.style.display = 'block';
      dropdown.style.opacity = '1';
      dropdown.classList.add('active');
    }
  }

  class MegaMenuStrategy extends MenuStrategy {
    handleMenuClick(menuState, dropdown) {
      const grid = dropdown.querySelector('.dropdown-grid');
      if (grid) {
        grid.style.display = 'flex';
        grid.style.visibility = 'visible';
        grid.style.pointerEvents = 'auto';
      }
      dropdown.style.display = 'block';
      dropdown.style.opacity = '1';
    }
  }

  class SubmenuStrategy extends MenuStrategy {
    handleMenuClick(menuState, dropdown) {
      dropdown.style.display = 'block';
      dropdown.style.opacity = '1';
    }
  }

  class MenuManager {
    constructor() {
      this.state = new MenuState();
      this.megaMenuStrategy = new MegaMenuStrategy();
      this.submenuStrategy = new SubmenuStrategy();
      this.hoverDelay = 200;
      this.hoverTimeout = null;
      this.init();
    }

    init() {
      this.setupStateObserver();
      this.setupEventDelegation();
      this.setupOutsideClickHandler();
      this.setupMouseLeaveHandler();
      this.setupKeyboardHandler();
      this.setupHoverHandlers();
    }

    setupHoverHandlers() {
      document.querySelectorAll('.site-header__nav-item').forEach(item => {
        const navLink = item.querySelector('.site-header__nav-link');
        const dropdown = item.querySelector('.dropdown-menu');

        if (dropdown) {
          // Show dropdown on hover for all nav items including Products
          item.addEventListener('mouseenter', () => {
            clearTimeout(this.hoverTimeout);
            this.hoverTimeout = setTimeout(() => {
              this.state.setActiveDropdown(dropdown, navLink);
            }, this.hoverDelay);
          });
        }
      });

      // Remove hover behavior from submenu back button - only use clicks
      document.removeEventListener('mouseover', this.submenuBackHandler);
    }

    setupMouseLeaveHandler() {
      document.querySelectorAll('.site-header__nav-item').forEach(item => {
        const navLink = item.querySelector('.site-header__nav-link');

        // Add mouseleave handler for all menu items including Products
        item.addEventListener('mouseleave', e => {
          clearTimeout(this.hoverTimeout);

          // Only close if not moving to dropdown or submenu
          if (
            !e.relatedTarget?.closest('.submenu') &&
            !e.relatedTarget?.closest('.dropdown-menu') &&
            !e.relatedTarget?.closest('.site-header__nav-item')
          ) {
            this.hoverTimeout = setTimeout(() => {
              this.state.closeAll();
            }, this.hoverDelay);
          }
        });
      });

      // Keep mouseout handling for all menus
      document.addEventListener('mouseout', e => {
        // Safe check for target element
        if (!e.target) return;

        if (
          e.target.closest('.dropdown-menu') &&
          !e.relatedTarget?.closest('.dropdown-menu') &&
          !e.relatedTarget?.closest('.submenu') &&
          !e.relatedTarget?.closest('.site-header__nav-item')
        ) {
          this.hoverTimeout = setTimeout(() => {
            this.state.closeAll();
          }, this.hoverDelay);
        }

        if (
          e.target.closest('.submenu') &&
          !e.relatedTarget?.closest('.submenu') &&
          !e.relatedTarget?.closest('.dropdown-menu') &&
          !e.relatedTarget?.closest('.site-header__nav-item')
        ) {
          this.hoverTimeout = setTimeout(() => {
            this.state.closeAll();
          }, this.hoverDelay);
        }
      });
    }

    setupKeyboardHandler() {
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && (this.state.activeDropdown || this.state.activeSubmenu)) {
          this.state.closeAll();
        }
      });
    }

    setupStateObserver() {
      this.state.subscribe(state => {
        // First hide all dropdowns except the active one
        document.querySelectorAll('.dropdown-menu').forEach(dropdown => {
          if (dropdown !== state.activeDropdown) {
            dropdown.style.display = 'none';
            dropdown.style.opacity = '1';
            const grid = dropdown.querySelector('.dropdown-grid');
            if (grid) {
              grid.style.display = 'none';
            }
          } else if (state.activeSubmenu) {
            const grid = dropdown.querySelector('.dropdown-grid');
            if (grid) {
              grid.style.pointerEvents = 'none';
            }
            // Ensure dropdown remains fully visible
            dropdown.style.opacity = '1';
          }
        });

        // Hide all submenus except the active one
        document.querySelectorAll('.submenu').forEach(submenu => {
          if (submenu !== state.activeSubmenu) {
            submenu.style.display = 'none';
          } else {
            submenu.style.display = 'block';
            submenu.style.pointerEvents = 'auto';
          }
        });

        // Show active dropdown if exists
        if (state.activeDropdown) {
          const hasGrid = state.activeDropdown.querySelector('.dropdown-grid');
          const strategy = hasGrid ? this.megaMenuStrategy : this.submenuStrategy;
          strategy.handleMenuClick(state, state.activeDropdown);
        }

        if (state.activeSubmenu) {
          state.activeSubmenu.style.display = 'block';
          state.activeSubmenu.style.pointerEvents = 'auto';

          if (state.activeDropdown) {
            // Keep dropdown fully visible
            state.activeDropdown.style.opacity = '1';

            const grid = state.activeDropdown.querySelector('.dropdown-grid');
            if (grid) {
              grid.style.pointerEvents = 'none';
            }
          }
        } else if (state.activeDropdown) {
          const grid = state.activeDropdown.querySelector('.dropdown-grid');
          if (grid) {
            grid.style.pointerEvents = 'auto';
          }
        }
      });
    }

    setupEventDelegation() {
      document.addEventListener('click', e => {
        // Handle nav links
        if (e.target.closest('.site-header__nav-link')) {
          const navLink = e.target.closest('.site-header__nav-link');
          const navItem = navLink.closest('.site-header__nav-item');
          const dropdown = navItem.querySelector('.dropdown-menu');

          if (dropdown) {
            e.preventDefault();
            if (this.state.activeDropdown === dropdown) {
              this.state.closeAll();
            } else {
              this.state.setActiveDropdown(dropdown, navLink);
            }
          }
        }

        // Handle submenu triggers
        if (e.target.closest('[data-submenu-trigger]')) {
          e.preventDefault();
          const trigger = e.target.closest('[data-submenu-trigger]');
          const submenuTarget = trigger.getAttribute('data-submenu-target');
          const submenu = document.querySelector(submenuTarget);

          if (submenu) {
            // Remove any existing submenu from DOM (DON'T ACTUALLY REMOVE THEM)
            document.querySelectorAll('.submenu').forEach(existingSubmenu => {
              if (existingSubmenu !== submenu) {
                existingSubmenu.style.display = 'none'; // Hide instead of removing
              }
            });

            // Position submenu inside the dropdown
            this.state.setActiveSubmenu(submenu);
          }
        }

        // Handle back button or Product Menu text click
        if (
          e.target.closest('.submenu-back') ||
          (e.target.closest('.submenu-back') && e.target.textContent.trim() === 'Product Menu') ||
          (e.target.textContent && e.target.textContent.trim() === 'Product Menu')
        ) {
          e.preventDefault();
          e.stopPropagation();

          // Close submenu and restore dropdown grid
          if (this.state.activeDropdown) {
            const grid = this.state.activeDropdown.querySelector('.dropdown-grid');
            if (grid) {
              grid.style.pointerEvents = 'auto';
              grid.style.visibility = 'visible';
              grid.style.display = 'flex';
            }
          }

          this.state.setActiveSubmenu(null);
        }

        // Handle close button - only close the submenu, not the whole dropdown
        if (e.target.closest('.submenu-close')) {
          e.preventDefault();
          e.stopPropagation();
          this.state.closeSubmenuOnly();
        }

        // Dismiss submenu when clicking outside submenu-content but inside submenu
        if (
          this.state.activeSubmenu &&
          !e.target.closest('.submenu-content') &&
          !e.target.closest('[data-submenu-trigger]')
        ) {
          e.preventDefault();
          e.stopPropagation();
          this.state.closeSubmenuOnly();
        }
      });
    }

    setupOutsideClickHandler() {
      document.addEventListener('click', e => {
        if (!e.target.closest('.site-header__nav-item')) {
          this.state.closeAll();
        }
      });
    }
  }

  // Initialize menu when DOM is ready
  const menuBuilder = new MenuBuilder(navigationData);
  const navigation = document.querySelector('.site-header__navigation');
  const existingNavList = navigation.querySelector('.site-header__nav-list');
  const newNavList = menuBuilder.createMainNav();

  if (existingNavList) {
    navigation.replaceChild(newNavList, existingNavList);
  } else {
    navigation.insertBefore(newNavList, navigation.firstChild);
  }

  new MenuManager();

  (function () {
    const mobileNavToggle = document.getElementById('mobile-nav-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileNavList = document.getElementById('mobile-nav-list');
    const mobileNavHeaderContainer = document.getElementById('mobile-nav-header-container');
    const mobileNavHeadingContainer = document.getElementById('mobile-nav-heading-container');
    let navStack = [];

    function buildMobileNavList(items, parentTitle = null, parentUrl = null, heading = null) {
      mobileNavList.innerHTML = '';
      mobileNavHeaderContainer.innerHTML = '';
      mobileNavHeadingContainer.innerHTML = '';
      // Submenu header row logic
      if (navStack.length > 1) {
        const current = navStack[navStack.length - 1];
        const subheader = document.createElement('div');
        const subHeaderLeft = document.createElement('div');
        const subHeaderRight = document.createElement('div');
        subheader.className = 'mobile-nav-subheader-row';
        // Back button
        const backBtn = document.createElement('button');
        backBtn.className = 'mobile-nav-back';
        backBtn.innerHTML = '<span class="material-symbols-outlined">arrow_back_ios</span>';
        backBtn.onclick = e => {
          e.stopPropagation();
          if (navStack.length > 1) {
            debugger;
            navStack.pop();
            const prev = navStack[navStack.length - 1];
            buildMobileNavList(prev.items, prev.parentTitle, prev.parentUrl, prev.heading);
          }
        };
        subHeaderLeft.appendChild(backBtn);
        // Title
        const titleSpan = document.createElement('span');
        titleSpan.className = 'mobile-nav-title';
        titleSpan.textContent = current.parentTitle || 'Main Menu';
        subHeaderLeft.appendChild(titleSpan);
        // View All link (if parentUrl)
        if (current.parentUrl) {
          const viewAll = document.createElement('a');
          viewAll.className = 'mobile-nav-viewall';
          viewAll.textContent = 'View All';
          viewAll.href = current.parentUrl;
          viewAll.onclick = e => {
            e.stopPropagation();
          };
          subHeaderRight.appendChild(viewAll);
        }
        // Spacer for flex alignment if no View All
        if (!current.parentUrl) {
          const spacer = document.createElement('span');
          spacer.style.flex = '1';
          subHeaderRight.appendChild(spacer);
        }
        // Close button
        const closeBtn = document.createElement('button');
        closeBtn.className = 'mobile-nav-close';
        closeBtn.setAttribute('aria-label', 'Close menu');
        closeBtn.innerHTML = '<span class="material-symbols-outlined">close</span>';
        closeBtn.onclick = e => {
          e.stopPropagation();
          closeMobileNav();
        };
        subHeaderRight.appendChild(closeBtn);
        subHeaderLeft.className = 'flex-center-start';
        subHeaderRight.className = 'flex-center-start';
        subheader.appendChild(subHeaderLeft);
        subheader.appendChild(subHeaderRight);
        mobileNavHeaderContainer.appendChild(subheader);
      } else {
        // Main menu header row ("Close" text + X)
        const closeRow = document.createElement('div');
        closeRow.className = 'mobile-nav-close-row';
        const closeText = document.createElement('span');
        closeText.className = 'mobile-nav-close-text';
        closeText.textContent = 'Close';
        const closeBtn = document.createElement('button');
        closeBtn.className = 'mobile-nav-close';
        closeBtn.setAttribute('aria-label', 'Close menu');
        closeBtn.innerHTML = '<span class="material-symbols-outlined">close</span>';
        closeBtn.onclick = e => {
          e.stopPropagation();
          closeMobileNav();
        };
        closeRow.appendChild(closeText);
        closeRow.appendChild(closeBtn);
        mobileNavHeaderContainer.appendChild(closeRow);
      }
      // Heading (if present)
      if (heading) {
        const headingEl = document.createElement('div');
        headingEl.className = 'mobile-nav-heading';
        headingEl.textContent = heading;
        mobileNavHeadingContainer.appendChild(headingEl);
      }
      // Render items
      items.forEach((item, idx) => {
        const li = document.createElement('li');
        li.className = 'mobile-nav-item';
        const hasChildren = Array.isArray(item.items) && item.items.length > 0;
        const btn = document.createElement('button');
        btn.className = 'mobile-nav-link';
        btn.innerHTML =
          (item.icon ? `<img src="${item.icon}" alt="" />` : '') +
          `<span>${item.title}</span>` +
          (hasChildren
            ? '<span class="material-symbols-outlined mobile-nav-add">add</span>'
            : '<span class="material-symbols-outlined mobile-nav-arrow">chevron_right</span>');
        btn.onclick = e => {
          e.stopPropagation();
          if (hasChildren) {
            navStack.push({
              items: item.items,
              parentTitle: heading || 'Main Menu',
              parentUrl: item.url,
              heading: item.title,
            });
            buildMobileNavList(item.items, item.title, item.url, item.title);
          } else if (item.url) {
            window.location.href = item.url;
          }
        };
        li.appendChild(btn);
        mobileNavList.appendChild(li);
      });
    }

    function openMobileNav() {
      mobileNav.classList.add('open');
      document.body.style.overflow = 'hidden';
      navStack = [
        { items: navigationData.mainNav, parentTitle: null, parentUrl: null, heading: null },
      ];
      buildMobileNavList(navigationData.mainNav);
      mobileNav.focus();
      // Hide the mobile header bar
      const mobileHeaderBar = document.querySelector('.mobile-header-bar');
      if (mobileHeaderBar) {
        mobileHeaderBar.style.display = 'none';
      }
    }
    function closeMobileNav() {
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
      navStack = [];
      // Show the mobile header bar
      const mobileHeaderBar = document.querySelector('.mobile-header-bar');
      if (mobileHeaderBar) {
        mobileHeaderBar.style.display = 'flex';
      }
    }
    mobileNavToggle.onclick = openMobileNav;
    // Remove old close handler, now handled in buildMobileNavList
    mobileNav.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeMobileNav();
      }
    });
  })();
})();
