const DreameMiotServices = require("./DreameMiotServices");
const DreameUtils = require("./DreameUtils");
const Quirk = require("../../core/Quirk");
const stateAttrs = require("../../entities/state/attributes");

class DreameQuirkFactory {
    /**
     *
     * @param {object} options
     * @param {import("./DreameValetudoRobot")} options.robot
     */
    constructor(options) {
        this.robot = options.robot;
    }
    /**
     * @param {string} id
     */
    getQuirk(id) {
        switch (id) {
            case DreameQuirkFactory.KNOWN_QUIRKS.CARPET_MODE_SENSITIVITY:
                return new Quirk({
                    id: id,
                    title: "Carpet Mode Sensitivity",
                    description: "Depending on the type of carpet in your home, the carpet mode might not trigger as expected. This tunable can help in these situations.",
                    options: ["low", "medium", "high"],
                    getter: async () => {
                        const res = await this.robot.miotHelper.readProperty(
                            DreameMiotServices["GEN2"].VACUUM_2.SIID,
                            DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.CARPET_MODE_SENSITIVITY.PIID
                        );

                        switch (res) {
                            case 3:
                                return "high";
                            case 2:
                                return "medium";
                            case 1:
                                return "low";
                            default:
                                throw new Error(`Received invalid sensitivity ${res}`);
                        }
                    },
                    setter: async (value) => {
                        let val;

                        switch (value) {
                            case "high":
                                val = 3;
                                break;
                            case "medium":
                                val = 2;
                                break;
                            case "low":
                                val = 1;
                                break;
                            default:
                                throw new Error(`Received invalid sensitivity ${value}`);
                        }

                        return this.robot.miotHelper.writeProperty(
                            DreameMiotServices["GEN2"].VACUUM_2.SIID,
                            DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.CARPET_MODE_SENSITIVITY.PIID,
                            val
                        );
                    }
                });
            case DreameQuirkFactory.KNOWN_QUIRKS.MOP_DOCK_MOP_ONLY_MODE:
                return new Quirk({
                    id: id,
                    title: "Mop Only",
                    description: "Disable the vacuum functionality when the mop pads are attached.",
                    options: ["on", "off"],
                    getter: async () => {
                        const res = await this.robot.miotHelper.readProperty(
                            DreameMiotServices["GEN2"].VACUUM_2.SIID,
                            DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.MOP_DOCK_SETTINGS.PIID
                        );

                        const deserializedResponse = DreameUtils.DESERIALIZE_MOP_DOCK_SETTINGS(res);

                        switch (deserializedResponse.operationMode) {
                            case 1:
                                return "on";
                            case 0:
                                return "off";
                            default:
                                throw new Error(`Received invalid value ${deserializedResponse.operationMode}`);
                        }
                    },
                    setter: async (value) => {
                        let val;

                        switch (value) {
                            case "on":
                                val = 1;
                                break;
                            case "off":
                                val = 0;
                                break;
                            default:
                                throw new Error(`Received invalid value ${value}`);
                        }

                        const res = await this.robot.miotHelper.readProperty(
                            DreameMiotServices["GEN2"].VACUUM_2.SIID,
                            DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.MOP_DOCK_SETTINGS.PIID
                        );
                        const deserializedResponse = DreameUtils.DESERIALIZE_MOP_DOCK_SETTINGS(res);

                        return this.robot.miotHelper.writeProperty(
                            DreameMiotServices["GEN2"].VACUUM_2.SIID,
                            DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.MOP_DOCK_SETTINGS.PIID,
                            DreameUtils.SERIALIZE_MOP_DOCK_SETTINGS({
                                waterGrade: deserializedResponse.waterGrade,
                                padCleaningFrequency: deserializedResponse.padCleaningFrequency,
                                operationMode: val
                            })
                        );
                    }
                });
            case DreameQuirkFactory.KNOWN_QUIRKS.MOP_DOCK_MOP_CLEANING_FREQUENCY:
                return new Quirk({
                    id: id,
                    title: "Mop Cleaning Frequency",
                    description: "Determine how often the robot should clean and re-wet its mopping pads during a cleanup.",
                    options: ["every_segment", "every_5_m2", "every_10_m2", "every_15_m2", "every_20_m2", "every_25_m2"],
                    getter: async () => {
                        const res = await this.robot.miotHelper.readProperty(
                            DreameMiotServices["GEN2"].VACUUM_2.SIID,
                            DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.MOP_DOCK_SETTINGS.PIID
                        );

                        const deserializedResponse = DreameUtils.DESERIALIZE_MOP_DOCK_SETTINGS(res);

                        switch (deserializedResponse.padCleaningFrequency) {
                            case 0:
                                return "every_segment";
                            case 5:
                                return "every_5_m2";
                            case 10:
                                return "every_10_m2";
                            case 15:
                                return "every_15_m2";
                            case 20:
                                return "every_20_m2";
                            case 25:
                                return "every_25_m2";
                            default:
                                throw new Error(`Received invalid value ${deserializedResponse.operationMode}`);
                        }
                    },
                    setter: async (value) => {
                        let val;

                        switch (value) {
                            case "every_segment":
                                val = 0;
                                break;
                            case "every_5_m2":
                                val = 5;
                                break;
                            case "every_10_m2":
                                val = 10;
                                break;
                            case "every_15_m2":
                                val = 15;
                                break;
                            case "every_20_m2":
                                val = 20;
                                break;
                            case "every_25_m2":
                                val = 25;
                                break;
                            default:
                                throw new Error(`Received invalid value ${value}`);
                        }

                        const res = await this.robot.miotHelper.readProperty(
                            DreameMiotServices["GEN2"].VACUUM_2.SIID,
                            DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.MOP_DOCK_SETTINGS.PIID
                        );
                        const deserializedResponse = DreameUtils.DESERIALIZE_MOP_DOCK_SETTINGS(res);

                        return this.robot.miotHelper.writeProperty(
                            DreameMiotServices["GEN2"].VACUUM_2.SIID,
                            DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.MOP_DOCK_SETTINGS.PIID,
                            DreameUtils.SERIALIZE_MOP_DOCK_SETTINGS({
                                waterGrade: deserializedResponse.waterGrade,
                                padCleaningFrequency: val,
                                operationMode: deserializedResponse.operationMode
                            })
                        );
                    }
                });
            case DreameQuirkFactory.KNOWN_QUIRKS.MOP_DOCK_UV_TREATMENT:
                return new Quirk({
                    id: id,
                    title: "Wastewater UV Treatment",
                    description: "Disinfect the waste water tank after each successful cleanup using the in-built UV-C light.",
                    options: ["on", "off"],
                    getter: async () => {
                        const res = await this.robot.miotHelper.readProperty(
                            DreameMiotServices["GEN2"].VACUUM_2.SIID,
                            DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.MOP_DOCK_UV_TREATMENT.PIID
                        );

                        switch (res) {
                            case 1:
                                return "on";
                            case 0:
                                return "off";
                            default:
                                throw new Error(`Received invalid value ${res}`);
                        }
                    },
                    setter: async (value) => {
                        let val;

                        switch (value) {
                            case "on":
                                val = 1;
                                break;
                            case "off":
                                val = 0;
                                break;
                            default:
                                throw new Error(`Received invalid value ${value}`);
                        }

                        return this.robot.miotHelper.writeProperty(
                            DreameMiotServices["GEN2"].VACUUM_2.SIID,
                            DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.MOP_DOCK_UV_TREATMENT.PIID,
                            val
                        );
                    }
                });
            case DreameQuirkFactory.KNOWN_QUIRKS.MOP_DOCK_DETERGENT:
                return new Quirk({
                    id: id,
                    title: "Detergent",
                    description: "Select if the Dock should automatically add detergent to the water",
                    options: ["on", "off", "Missing detergent cartridge"],
                    getter: async () => {
                        const res = await this.robot.miotHelper.readProperty(
                            DreameMiotServices["GEN2"].VACUUM_2.SIID,
                            DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.MOP_DOCK_DETERGENT.PIID
                        );

                        switch (res) {
                            case 0:
                                return "off";
                            case 1:
                                return "on";
                            case 2:
                                return "Missing detergent cartridge";
                            case 3: {
                                // 3 is a reminder to reset the consumable if a _new_ cartridge was installed
                                // It kinda probably behaves the same as 1, but for good measure, we shall do
                                // what the vendor app does and also set it to 1 as soon as we see it

                                await this.robot.miotHelper.writeProperty(
                                    DreameMiotServices["GEN2"].VACUUM_2.SIID,
                                    DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.MOP_DOCK_DETERGENT.PIID,
                                    1
                                );

                                return "on";
                            }

                            default:
                                throw new Error(`Received invalid value ${res}`);
                        }
                    },
                    setter: async (value) => {
                        let val;

                        switch (value) {
                            case "off":
                                val = 0;
                                break;
                            case "on":
                                val = 1;
                                break;
                            case "Missing detergent cartridge":
                                throw new Error("This informational message is not a user-selectable option");
                            default:
                                throw new Error(`Received invalid value ${value}`);
                        }

                        return this.robot.miotHelper.writeProperty(
                            DreameMiotServices["GEN2"].VACUUM_2.SIID,
                            DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.MOP_DOCK_DETERGENT.PIID,
                            val
                        );
                    }
                });
            case DreameQuirkFactory.KNOWN_QUIRKS.MOP_DOCK_WET_DRY_SWITCH:
                return new Quirk({
                    id: id,
                    title: "Pre-Wet Mops",
                    description: "Select \"dry\" if you don't want the dock to wet the mops before cleaning. This can be useful if there's a spill that you want to mop up.",
                    options: ["Wet", "Dry"],
                    getter: async () => {
                        const res = await this.robot.miotHelper.readProperty(
                            DreameMiotServices["GEN2"].VACUUM_2.SIID,
                            DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.MOP_DOCK_WET_DRY_SWITCH.PIID
                        );

                        switch (res) {
                            case 1:
                                return "Wet";
                            case 0:
                                return "Dry";
                            default:
                                throw new Error(`Received invalid value ${res}`);
                        }
                    },
                    setter: async (value) => {
                        let val;

                        switch (value) {
                            case "Wet":
                                val = 1;
                                break;
                            case "Dry":
                                val = 0;
                                break;
                            default:
                                throw new Error(`Received invalid value ${value}`);
                        }

                        return this.robot.miotHelper.writeProperty(
                            DreameMiotServices["GEN2"].VACUUM_2.SIID,
                            DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.MOP_DOCK_WET_DRY_SWITCH.PIID,
                            val
                        );
                    }
                });
            case DreameQuirkFactory.KNOWN_QUIRKS.MOP_DOCK_AUTO_REPAIR_TRIGGER:
                return new Quirk({
                    id: id,
                    title: "Mop Dock Auto Repair",
                    description: "If the mops don't stay wet during cleaning, there might be air in the system," +
                        "preventing the water tank in the robot from being filled. In that case, try running this a few times.",
                    options: ["select_to_trigger", "trigger"],
                    getter: async () => {
                        return "select_to_trigger";
                    },
                    setter: async (value) => {
                        if (value === "trigger") {
                            return this.robot.miotHelper.writeProperty(
                                99,
                                8,
                                JSON.stringify({ "bittest": [19, 0] })
                            );
                        }
                    }
                });
            case DreameQuirkFactory.KNOWN_QUIRKS.WATER_HOOKUP_TEST_TRIGGER:
                return new Quirk({
                    id: id,
                    title: "Water Hookup Test",
                    description: "Test if the permanent water hookup has been installed correctly. " +
                        "Listen to the robots' voice prompts for status updates. If errors should occur, they will be raised as ValetudoEvents.",
                    options: ["select_to_trigger", "trigger"],
                    getter: async () => {
                        return "select_to_trigger";
                    },
                    setter: async (value) => {
                        if (value === "trigger") {
                            return this.robot.miotHelper.writeProperty(
                                99,
                                8,
                                JSON.stringify({ "bittest": [20, 0] })
                            );
                        }
                    }
                });
            case DreameQuirkFactory.KNOWN_QUIRKS.DRAIN_INTERNAL_WATER_TANK:
                return new Quirk({
                    id: id,
                    title: "Drain internal water tank",
                    description: "Drain the internal water tank of the robot into the dock. " +
                        "This can be useful if the robot is to be transported or stored for a while. May take up to 3 minutes.",
                    options: ["select_to_trigger", "trigger"],
                    getter: async () => {
                        return "select_to_trigger";
                    },
                    setter: async (value) => {
                        if (value === "trigger") {
                            await this.robot.miotHelper.executeAction(
                                DreameMiotServices["GEN2"].VACUUM_2.SIID,
                                DreameMiotServices["GEN2"].VACUUM_2.ACTIONS.MOP_DOCK_INTERACT.AIID,
                                [
                                    {
                                        piid: DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.ADDITIONAL_CLEANUP_PROPERTIES.PIID,
                                        value: "7,1"
                                    }
                                ]
                            );
                        }
                    }
                });
            case DreameQuirkFactory.KNOWN_QUIRKS.EDGE_EXTENSION_FREQUENCY:
                return new Quirk({
                    id: id,
                    title: "Edge Extension: Frequency",
                    description: "Select when/how often mop and side brush (each when enabled) should be extended to increase coverage in corners and close to walls.",
                    options: ["automatic", "each_cleanup", "every_7_days"],
                    getter: async () => {
                        const res = await this.robot.miotHelper.readProperty(
                            DreameMiotServices["GEN2"].VACUUM_2.SIID,
                            DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.MISC_TUNABLES.PIID
                        );

                        const deserializedResponse = DreameUtils.DESERIALIZE_MISC_TUNABLES(res);
                        switch (deserializedResponse.ExtrFreq) {
                            case 1:
                                return "automatic";
                            case 2:
                                return "each_cleanup";
                            case 7:
                                return "every_7_days";
                            default:
                                throw new Error(`Received invalid value ${deserializedResponse.ExtrFreq}`);
                        }
                    },
                    setter: async (value) => {
                        let val;

                        switch (value) {
                            case "automatic":
                                val = 1;
                                break;
                            case "each_cleanup":
                                val = 2;
                                break;
                            case "every_7_days":
                                val = 7;
                                break;
                            default:
                                throw new Error(`Received invalid value ${value}`);
                        }

                        return this.robot.miotHelper.writeProperty(
                            DreameMiotServices["GEN2"].VACUUM_2.SIID,
                            DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.MISC_TUNABLES.PIID,
                            DreameUtils.SERIALIZE_MISC_TUNABLES_SINGLE_TUNABLE({
                                ExtrFreq: val
                            })
                        );
                    }
                });
            case DreameQuirkFactory.KNOWN_QUIRKS.CARPET_DETECTION_AUTO_DEEP_CLEANING:
                return new Quirk({
                    id: id,
                    title: "Deep carpet cleaning",
                    description: "When enabled, the robot will automatically slowly clean detected carpets with twice the cleanup passes in alternating directions.",
                    options: ["on", "off"],
                    getter: async () => {
                        const res = await this.robot.miotHelper.readProperty(
                            DreameMiotServices["GEN2"].VACUUM_2.SIID,
                            DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.MISC_TUNABLES.PIID
                        );

                        const deserializedResponse = DreameUtils.DESERIALIZE_MISC_TUNABLES(res);
                        switch (deserializedResponse.CarpetFineClean) {
                            case 1:
                                return "on";
                            case 0:
                            case -1:
                                return "off";
                            default:
                                throw new Error(`Received invalid value ${deserializedResponse.CarpetFineClean}`);
                        }
                    },
                    setter: async (value) => {
                        let val;

                        switch (value) {
                            case "on":
                                val = 1;
                                break;
                            case "off":
                                val = 0;
                                break;
                            default:
                                throw new Error(`Received invalid value ${value}`);
                        }

                        return this.robot.miotHelper.writeProperty(
                            DreameMiotServices["GEN2"].VACUUM_2.SIID,
                            DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.MISC_TUNABLES.PIID,
                            DreameUtils.SERIALIZE_MISC_TUNABLES_SINGLE_TUNABLE({
                                CarpetFineClean: val
                            })
                        );
                    }
                });
            case DreameQuirkFactory.KNOWN_QUIRKS.MOP_DOCK_WATER_USAGE:
                return new Quirk({
                    id: id,
                    title: "Mop Dock Mop Wash Intensity",
                    description: "Higher settings mean more water and longer wash cycles.",
                    options: ["low", "medium", "high"],
                    getter: async () => {
                        const res = await this.robot.miotHelper.readProperty(
                            DreameMiotServices["GEN2"].VACUUM_2.SIID,
                            DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.MOP_DOCK_WATER_USAGE.PIID
                        );

                        switch (res) {
                            case 2:
                                return "high";
                            case 1:
                                return "medium";
                            case 0:
                                return "low";
                            default:
                                throw new Error(`Received invalid intensity ${res}`);
                        }
                    },
                    setter: async (value) => {
                        let val;

                        switch (value) {
                            case "high":
                                val = 2;
                                break;
                            case "medium":
                                val = 1;
                                break;
                            case "low":
                                val = 0;
                                break;
                            default:
                                throw new Error(`Received invalid intensity ${value}`);
                        }

                        return this.robot.miotHelper.writeProperty(
                            DreameMiotServices["GEN2"].VACUUM_2.SIID,
                            DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.MOP_DOCK_WATER_USAGE.PIID,
                            val
                        );
                    }
                });
            case DreameQuirkFactory.KNOWN_QUIRKS.SIDE_BRUSH_EXTEND:
                return new Quirk({
                    id: id,
                    title: "Edge Extension: Side Brush",
                    description: "Automatically extend the side brush to further reach into corners or below furniture.",
                    options: ["on", "off"],
                    getter: async () => {
                        const res = await this.robot.miotHelper.readProperty(
                            DreameMiotServices["GEN2"].VACUUM_2.SIID,
                            DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.MISC_TUNABLES.PIID
                        );

                        const deserializedResponse = DreameUtils.DESERIALIZE_MISC_TUNABLES(res);
                        switch (deserializedResponse.SbrushExtrSwitch) {
                            case 1:
                                return "on";
                            case 0:
                                return "off";
                            default:
                                throw new Error(`Received invalid value ${deserializedResponse.SbrushExtrSwitch}`);
                        }
                    },
                    setter: async (value) => {
                        let val;

                        switch (value) {
                            case "on":
                                val = 1;
                                break;
                            case "off":
                                val = 0;
                                break;
                            default:
                                throw new Error(`Received invalid value ${value}`);
                        }

                        return this.robot.miotHelper.writeProperty(
                            DreameMiotServices["GEN2"].VACUUM_2.SIID,
                            DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.MISC_TUNABLES.PIID,
                            DreameUtils.SERIALIZE_MISC_TUNABLES_SINGLE_TUNABLE({
                                SbrushExtrSwitch: val
                            })
                        );
                    }
                });
            case DreameQuirkFactory.KNOWN_QUIRKS.DETACH_MOPS:
                return new Quirk({
                    id: id,
                    title: "Detach Mops",
                    description: "When enabled, the robot will leave the mop pads in the dock when running a vacuum-only cleanup.",
                    options: ["on", "off"],
                    getter: async () => {
                        const res = await this.robot.miotHelper.readProperty(
                            DreameMiotServices["GEN2"].VACUUM_2.SIID,
                            DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.MOP_DETACH.PIID
                        );

                        switch (res) {
                            case 1:
                                return "on";
                            case 0:
                                return "off";
                            default:
                                throw new Error(`Received invalid value ${res}`);
                        }
                    },
                    setter: async (value) => {
                        let val;

                        switch (value) {
                            case "on":
                                val = 1;
                                break;
                            case "off":
                                val = 0;
                                break;
                            default:
                                throw new Error(`Received invalid value ${value}`);
                        }

                        return this.robot.miotHelper.writeProperty(
                            DreameMiotServices["GEN2"].VACUUM_2.SIID,
                            DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.MOP_DETACH.PIID,
                            val
                        );
                    }
                });
            case DreameQuirkFactory.KNOWN_QUIRKS.MOP_DOCK_CLEANING_PROCESS_TRIGGER:
                return new Quirk({
                    id: id,
                    title: "Mop Dock Cleaning Process",
                    description: "Trigger a manual base cleaning. The robot needs to be docked. " +
                        "Keep a brush ready and follow the instructions the robot will give you.",
                    options: ["select_to_trigger", "trigger"],
                    getter: async () => {
                        return "select_to_trigger";
                    },
                    setter: async (value) => {
                        if (value === "trigger") {
                            const mopAttachmentState = this.robot.state.getFirstMatchingAttribute({
                                attributeClass: stateAttrs.AttachmentStateAttribute.name,
                                attributeType: stateAttrs.AttachmentStateAttribute.TYPE.MOP
                            });

                            if (mopAttachmentState?.attached === true) {
                                return this.robot.miotHelper.executeAction(
                                    DreameMiotServices["GEN2"].VACUUM_2.SIID,
                                    DreameMiotServices["GEN2"].VACUUM_2.ACTIONS.MOP_DOCK_INTERACT.AIID,
                                    [
                                        {
                                            piid: DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.ADDITIONAL_CLEANUP_PROPERTIES.PIID,
                                            value: "5,1"
                                        }
                                    ]
                                );
                            } else {
                                // Without this, on robots that can detach the mops and leave it in the dock like the x40,
                                // the firmware was observed to lock up indefinitely on trigger
                                // Possibly, it triggers a failsafe, as it might assume that the mop pads are inside the dock

                                throw new Error("The mop pads need to be attached");
                            }
                        }
                    }
                });
            case DreameQuirkFactory.KNOWN_QUIRKS.SIDE_BRUSH_ON_CARPET:
                return new Quirk({
                    id: id,
                    title: "Side Brush on Carpet",
                    description: "Select if the side brush should spin when cleaning carpets.",
                    options: ["on", "off"],
                    getter: async () => {
                        const res = await this.robot.miotHelper.readProperty(
                            DreameMiotServices["GEN2"].MOP_EXPANSION.SIID,
                            DreameMiotServices["GEN2"].MOP_EXPANSION.PROPERTIES.SIDE_BRUSH_ON_CARPET.PIID
                        );

                        switch (res) {
                            case 1:
                                return "on";
                            case 0:
                                return "off";
                            default:
                                throw new Error(`Received invalid value ${res}`);
                        }
                    },
                    setter: async (value) => {
                        let val;

                        switch (value) {
                            case "on":
                                val = 1;
                                break;
                            case "off":
                                val = 0;
                                break;
                            default:
                                throw new Error(`Received invalid value ${value}`);
                        }

                        return this.robot.miotHelper.writeProperty(
                            DreameMiotServices["GEN2"].MOP_EXPANSION.SIID,
                            DreameMiotServices["GEN2"].MOP_EXPANSION.PROPERTIES.SIDE_BRUSH_ON_CARPET.PIID,
                            val
                        );
                    }
                });
            case DreameQuirkFactory.KNOWN_QUIRKS.CARPET_FIRST:
                return new Quirk({
                    id: id,
                    title: "Carpet First",
                    description: "When enabled, the robot will first clean all carpet areas before then continuing with the rest of the cleanup.",
                    options: ["off", "on"],
                    getter: async () => {
                        const res = await this.robot.miotHelper.readProperty(
                            DreameMiotServices["GEN2"].MOP_EXPANSION.SIID,
                            DreameMiotServices["GEN2"].MOP_EXPANSION.PROPERTIES.CLEAN_CARPET_FIRST.PIID
                        );

                        switch (res) {
                            case 1:
                                return "on";
                            case 0:
                            case -1:
                                return "off";
                            default:
                                throw new Error(`Received invalid value ${res}`);
                        }
                    },
                    setter: async (value) => {
                        let val;

                        switch (value) {
                            case "on":
                                val = 1;
                                break;
                            case "off":
                                val = 0;
                                break;
                            default:
                                throw new Error(`Received invalid value ${value}`);
                        }

                        return this.robot.miotHelper.writeProperty(
                            DreameMiotServices["GEN2"].MOP_EXPANSION.SIID,
                            DreameMiotServices["GEN2"].MOP_EXPANSION.PROPERTIES.CLEAN_CARPET_FIRST.PIID,
                            val
                        );
                    }
                });
            case DreameQuirkFactory.KNOWN_QUIRKS.AGGRESSIVE_ERP_POWER_SAVING:
                return new Quirk({
                    id: id,
                    title: "ErP Power Saving",
                    description: "When enabled, to comply with EU Regulation 2023/826, the robot will aggressively powersave. " +
                        "The way they've implemented it cut corners, leading to it being quite hard on the battery, constantly looping through letting it run down ~7%, then recharging. " +
                        "From my understanding, this is worse than just idling with a fully charged battery. I thus highly recommend turning this off. " +
                        "The miniscule power savings are not worth the extra spending of having to buy a new battery.",
                    options: ["on", "off"],
                    getter: async () => {
                        const res = await this.robot.miotHelper.readProperty(
                            DreameMiotServices["GEN2"].MOP_EXPANSION.SIID,
                            DreameMiotServices["GEN2"].MOP_EXPANSION.PROPERTIES.AGGRESSIVE_ERP_POWER_SAVING.PIID
                        );

                        switch (res) {
                            case 1:
                                return "on";
                            case 0:
                                return "off";
                            default:
                                throw new Error(`Received invalid value ${res}`);
                        }
                    },
                    setter: async (value) => {
                        let val;

                        switch (value) {
                            case "on":
                                val = 1;
                                break;
                            case "off":
                                val = 0;
                                break;
                            default:
                                throw new Error(`Received invalid value ${value}`);
                        }

                        return this.robot.miotHelper.writeProperty(
                            DreameMiotServices["GEN2"].MOP_EXPANSION.SIID,
                            DreameMiotServices["GEN2"].MOP_EXPANSION.PROPERTIES.AGGRESSIVE_ERP_POWER_SAVING.PIID,
                            val
                        );
                    }
                });
            case DreameQuirkFactory.KNOWN_QUIRKS.CHARGING_LIMIT:
                return new Quirk({
                    id: id,
                    title: "Charging Limit",
                    description: "Only charge the battery to the specified SoC. May increase battery longevity.",
                    options: ["100%", "95%", "90%", "85%", "80%"],
                    getter: async () => {
                        const res = await this.robot.miotHelper.readProperty(
                            DreameMiotServices["GEN2"].MOP_EXPANSION.SIID,
                            DreameMiotServices["GEN2"].MOP_EXPANSION.PROPERTIES.CHARGING_LIMIT.PIID
                        );

                        switch (res) {
                            case 100:
                                return "100%";
                            case 95:
                                return "95%";
                            case 90:
                                return "90%";
                            case 85:
                                return "85%";
                            case 80:
                                return "80%";
                            default:
                                return "80%";
                        }
                    },
                    setter: async (value) => {
                        let val;

                        switch (value) {
                            case "100%":
                                val = 100;
                                break;
                            case "95%":
                                val = 95;
                                break;
                            case "90%":
                                val = 90;
                                break;
                            case "85%":
                                val = 85;
                                break;
                            case "80%":
                                val = 80;
                                break;
                            default:
                                throw new Error(`Received invalid value ${value}`);
                        }

                        return this.robot.miotHelper.writeProperty(
                            DreameMiotServices["GEN2"].MOP_EXPANSION.SIID,
                            DreameMiotServices["GEN2"].MOP_EXPANSION.PROPERTIES.CHARGING_LIMIT.PIID,
                            val
                        );
                    }
                });
            case DreameQuirkFactory.KNOWN_QUIRKS.DUSTBAG_AUTO_DRYING:
                return new Quirk({
                    id: id,
                    title: "Dustbag Auto-Drying",
                    description: "When enabled, the robot will dry the dustbag after every mopping cleanup. "+
                            "Unless you live in super humid climates, this doesn't make sense probably 98% of the time, "+
                            "wasting almost an additional 200Wh after every single cleanup. "+
                            "I highly recommend turning this off and only using the dustbag drying as needed (if at all).",
                    options: ["on", "off"],
                    getter: async () => {
                        const res = await this.robot.miotHelper.readProperty(
                            DreameMiotServices["GEN2"].MOP_EXPANSION.SIID,
                            DreameMiotServices["GEN2"].MOP_EXPANSION.PROPERTIES.DUSTBAG_AUTO_DRYING.PIID
                        );

                        switch (res) {
                            case 1:
                                return "on";
                            case 0:
                                return "off";
                            default:
                                throw new Error(`Received invalid value ${res}`);
                        }
                    },
                    setter: async (value) => {
                        let val;

                        switch (value) {
                            case "on":
                                val = 1;
                                break;
                            case "off":
                                val = 0;
                                break;
                            default:
                                throw new Error(`Received invalid value ${value}`);
                        }

                        return this.robot.miotHelper.writeProperty(
                            DreameMiotServices["GEN2"].MOP_EXPANSION.SIID,
                            DreameMiotServices["GEN2"].MOP_EXPANSION.PROPERTIES.DUSTBAG_AUTO_DRYING.PIID,
                            val
                        );
                    }
                });
            case DreameQuirkFactory.KNOWN_QUIRKS.DUSTBAG_DRYING:
                return new Quirk({
                    id: id,
                    title: "Dustbag Drying",
                    description: "Control the dustbag drying feature and observe its state.",
                    options: ["drying", "idle", "paused"],
                    getter: async () => {
                        const res = await this.robot.miotHelper.readProperty(
                            DreameMiotServices["GEN2"].MISC_STATES.SIID,
                            DreameMiotServices["GEN2"].MISC_STATES.PROPERTIES.MOP_DOCK_DUSTBAG_DRYING_STATUS.PIID
                        );

                        switch (res) {
                            case 2:
                                return "paused";
                            case 1:
                                return "drying";
                            case 0:
                                return "idle";
                            default:
                                throw new Error(`Received invalid value ${res}`);
                        }
                    },
                    setter: async (value) => {
                        switch (value) {
                            case "drying": {
                                await this.robot.miotHelper.executeAction(
                                    DreameMiotServices["GEN2"].VACUUM_2.SIID,
                                    DreameMiotServices["GEN2"].VACUUM_2.ACTIONS.MOP_DOCK_INTERACT.AIID,
                                    [
                                        {
                                            piid: DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.ADDITIONAL_CLEANUP_PROPERTIES.PIID,
                                            value: "14,1"
                                        }
                                    ]
                                );
                                break;
                            }
                            case "idle":
                            case "paused": {
                                await this.robot.miotHelper.executeAction(
                                    DreameMiotServices["GEN2"].VACUUM_2.SIID,
                                    DreameMiotServices["GEN2"].VACUUM_2.ACTIONS.MOP_DOCK_INTERACT.AIID,
                                    [
                                        {
                                            piid: DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.ADDITIONAL_CLEANUP_PROPERTIES.PIID,
                                            value: "14,0"
                                        }
                                    ]
                                );
                                break;
                            }
                            default:
                                throw new Error(`Received invalid value ${value}`);
                        }
                    }
                });
            case DreameQuirkFactory.KNOWN_QUIRKS.OBSTACLE_RETRY_CLEAN_LATER:
                return new Quirk({
                    id: id,
                    title: "Obstacle Retry Clean Later",
                    description: "When enabled, the robot will skip cleaning around temporary obstacles such as humans or pets " +
                        "and come back to those areas later, assuming that the obstacle will then be gone.",
                    options: ["on", "off"],
                    getter: async () => {
                        const res = await this.robot.miotHelper.readProperty(
                            DreameMiotServices["GEN2"].MOP_EXPANSION.SIID,
                            DreameMiotServices["GEN2"].MOP_EXPANSION.PROPERTIES.OBSTACLE_RETRY_CLEAN_LATER.PIID
                        );

                        switch (res) {
                            case 1:
                                return "on";
                            case 0:
                                return "off";
                            default:
                                throw new Error(`Received invalid value ${res}`);
                        }
                    },
                    setter: async (value) => {
                        let val;

                        switch (value) {
                            case "on":
                                val = 1;
                                break;
                            case "off":
                                val = 0;
                                break;
                            default:
                                throw new Error(`Received invalid value ${value}`);
                        }

                        return this.robot.miotHelper.writeProperty(
                            DreameMiotServices["GEN2"].MOP_EXPANSION.SIID,
                            DreameMiotServices["GEN2"].MOP_EXPANSION.PROPERTIES.OBSTACLE_RETRY_CLEAN_LATER.PIID,
                            val
                        );
                    }
                });
            case DreameQuirkFactory.KNOWN_QUIRKS.HURDLE_CROSSING_MODE:
                return new Quirk({
                    id: id,
                    title: "Hurdle Crossing Mode",
                    description: "Select if the robot should cross hurdles, thresholds and similar either with both wheels "+
                            "at the same time, or one after the other.",
                    options: ["sequential", "synchronized"],
                    getter: async () => {
                        const res = await this.robot.miotHelper.readProperty(
                            DreameMiotServices["GEN2"].MOP_EXPANSION.SIID,
                            DreameMiotServices["GEN2"].MOP_EXPANSION.PROPERTIES.HURDLE_CROSSING_MODE.PIID
                        );

                        switch (res) {
                            case 1:
                                return "synchronized";
                            case 0:
                                return "sequential";
                            default:
                                throw new Error(`Received invalid value ${res}`);
                        }
                    },
                    setter: async (value) => {
                        let val;

                        switch (value) {
                            case "synchronized":
                                val = 1;
                                break;
                            case "sequential":
                                val = 0;
                                break;
                            default:
                                throw new Error(`Received invalid value ${value}`);
                        }

                        return this.robot.miotHelper.writeProperty(
                            DreameMiotServices["GEN2"].MOP_EXPANSION.SIID,
                            DreameMiotServices["GEN2"].MOP_EXPANSION.PROPERTIES.HURDLE_CROSSING_MODE.PIID,
                            val
                        );
                    }
                });
            case DreameQuirkFactory.KNOWN_QUIRKS.FAN_SPEED_ONE_TIME_TURBO:
                return new Quirk({
                    id: id,
                    title: "Fan Speed Turbo",
                    description: "When enabled, the next cleanup will be done with even higher suction power. Disables itself afterwards.",
                    options: ["on", "off"],
                    getter: async () => {
                        const res = await this.robot.miotHelper.readProperty(
                            DreameMiotServices["GEN2"].VACUUM_2.SIID,
                            DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.MISC_TUNABLES.PIID
                        );

                        const deserializedResponse = DreameUtils.DESERIALIZE_MISC_TUNABLES(res);
                        switch (deserializedResponse.SuctionMax) {
                            case 1:
                                return "on";
                            case 0:
                                return "off";
                            default:
                                return "off";
                        }
                    },
                    setter: async (value) => {
                        let val;

                        switch (value) {
                            case "on":
                                val = 1;
                                break;
                            case "off":
                                val = 0;
                                break;
                            default:
                                throw new Error(`Received invalid value ${value}`);
                        }

                        return this.robot.miotHelper.writeProperty(
                            DreameMiotServices["GEN2"].VACUUM_2.SIID,
                            DreameMiotServices["GEN2"].VACUUM_2.PROPERTIES.MISC_TUNABLES.PIID,
                            DreameUtils.SERIALIZE_MISC_TUNABLES_SINGLE_TUNABLE({
                                SuctionMax: val
                            })
                        );
                    }
                });
            case DreameQuirkFactory.KNOWN_QUIRKS.AUTOMATIC_LIDAR_TOWER_RETRACTION:
                return new Quirk({
                    id: id,
                    title: "Automatic Lidar Tower Retraction",
                    description: "Decide if and how the robot should retract its Lidar tower to fit below low furniture. " +
                        "\"aggressive\" leaves little safety margin, which leads to better coverage but also occasional top scratches on the robot.",
                    options: ["off", "conservative", "aggressive"],
                    getter: async () => {
                        const res = await this.robot.miotHelper.readProperty(
                            DreameMiotServices["GEN2"].MOP_EXPANSION.SIID,
                            DreameMiotServices["GEN2"].MOP_EXPANSION.PROPERTIES.AUTOMATIC_LIDAR_TOWER_RETRACTION.PIID
                        );

                        switch (res) {
                            case 2:
                                return "aggressive";
                            case 1:
                                return "conservative";
                            case 0:
                                return "off";
                            default:
                                throw new Error(`Received invalid value ${res}`);
                        }
                    },
                    setter: async (value) => {
                        let val;

                        switch (value) {
                            case "aggressive":
                                val = 2;
                                break;
                            case "conservative":
                                val = 1;
                                break;
                            case "off":
                                val = 0;
                                break;
                            default:
                                throw new Error(`Received invalid value ${value}`);
                        }

                        return this.robot.miotHelper.writeProperty(
                            DreameMiotServices["GEN2"].MOP_EXPANSION.SIID,
                            DreameMiotServices["GEN2"].MOP_EXPANSION.PROPERTIES.AUTOMATIC_LIDAR_TOWER_RETRACTION.PIID,
                            val
                        );
                    }
                });
            case DreameQuirkFactory.KNOWN_QUIRKS.STATUS_LED:
                return new Quirk({
                    id: id,
                    title: "Status LED",
                    description: "Setting this to \"off\" will turn off the status indicator LED. Only applies during cleanups for some reason.",
                    options: ["on", "off"],
                    getter: async () => {
                        const res = await this.robot.miotHelper.readProperty(
                            DreameMiotServices["GEN2"].MOP_EXPANSION.SIID,
                            DreameMiotServices["GEN2"].MOP_EXPANSION.PROPERTIES.STATUS_LED.PIID
                        );

                        switch (res) {
                            case 1:
                                return "on";
                            case 0:
                                return "off";
                            default:
                                throw new Error(`Received invalid value ${res}`);
                        }
                    },
                    setter: async (value) => {
                        let val;

                        switch (value) {
                            case "on":
                                val = 1;
                                break;
                            case "off":
                                val = 0;
                                break;
                            default:
                                throw new Error(`Received invalid value ${value}`);
                        }

                        return this.robot.miotHelper.writeProperty(
                            DreameMiotServices["GEN2"].MOP_EXPANSION.SIID,
                            DreameMiotServices["GEN2"].MOP_EXPANSION.PROPERTIES.STATUS_LED.PIID,
                            val
                        );
                    }
                });
            default:
                throw new Error(`There's no quirk with id ${id}`);
        }
    }
}

DreameQuirkFactory.KNOWN_QUIRKS = {
    CARPET_MODE_SENSITIVITY: "f8cb91ab-a47a-445f-b300-0aac0d4937c0",
    MOP_DOCK_MOP_ONLY_MODE: "6afbb882-c4c4-4672-b008-887454e6e0d1",
    MOP_DOCK_MOP_CLEANING_FREQUENCY: "a6709b18-57af-4e11-8b4c-8ae33147ab34",
    MOP_DOCK_UV_TREATMENT: "7f97b603-967f-44f0-9dfb-35bcdc21f433",
    MOP_DOCK_DETERGENT: "a2a03d42-c710-45e5-b53a-4bc62778589f",
    MOP_DOCK_WET_DRY_SWITCH: "66adac0f-0a16-4049-b6ac-080ef702bb39",
    MOP_DOCK_AUTO_REPAIR_TRIGGER: "ae753798-aa4f-4b35-a60c-91e7e5ae76f3",
    DRAIN_INTERNAL_WATER_TANK: "3e1b0851-3a5a-4943-bea6-dea3d7284bff",
    CARPET_DETECTION_AUTO_DEEP_CLEANING: "9450a668-88d7-4ff3-9455-a78b485fb33b",
    MOP_DOCK_WATER_USAGE: "2d4ce805-ebf7-4dcf-b919-c5fe4d4f2de3",
    SIDE_BRUSH_EXTEND: "e560d60c-76de-4ccc-8c01-8ccbcece850e",
    EDGE_EXTENSION_FREQUENCY: "8f6a7013-794e-40d9-9bbe-8fdeed7c0b9d",
    DETACH_MOPS: "4a52e16b-3c73-479d-b308-7f0bbdde0884",
    MOP_DOCK_CLEANING_PROCESS_TRIGGER: "42c7db4b-2cad-4801-a526-44de8944a41f",
    WATER_HOOKUP_TEST_TRIGGER: "86094736-d66e-40c3-807c-3f5ef33cbf09",
    SIDE_BRUSH_ON_CARPET: "d23d7e7e-ef74-42a6-8a0a-4163742e437b",
    CARPET_FIRST: "3d6cd658-c72a-48d9-ba54-38cf2d26e2f6",
    AGGRESSIVE_ERP_POWER_SAVING: "a09a213f-703d-4b3e-aafe-af55356f2c45",
    CHARGING_LIMIT: "afa79ff9-2078-4d39-b960-c61c2baa42b1",
    DUSTBAG_AUTO_DRYING: "78d15359-c431-4602-99ed-17fd74a6d91d",
    DUSTBAG_DRYING: "9e194ec7-bc25-4187-8163-b796f213c3c3",
    HURDLE_CROSSING_MODE: "a8fcf6a3-80ed-4149-89ef-d81936b8e080",
    OBSTACLE_RETRY_CLEAN_LATER: "15f0a896-c563-4560-b897-a586bd33a312",
    FAN_SPEED_ONE_TIME_TURBO: "017c40b7-dc24-48e8-a6e0-19d66528fa6d",
    AUTOMATIC_LIDAR_TOWER_RETRACTION: "3cdbd667-0729-4b18-8aa0-74dfc613e1c3",
    STATUS_LED: "be8d6b24-65e0-42ce-8ee4-3739c407c988"
};

module.exports = DreameQuirkFactory;
