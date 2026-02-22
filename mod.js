// Extends durations of selected maintenance buff skills to 8 hours

// === RotW Characters ===
const skillsFilename = 'global\\excel\\skills.txt';
const skills = D2RMM.readTsv(skillsFilename);

// === Unconverted Characters ===
const baseSkillsFilename = 'global\\excel\\base\\skills.txt';
const baseSkills = D2RMM.readTsv(baseSkillsFilename);

// === Shrines files ===
const shrinesFilename = 'global\\excel\\shrines.txt';
const baseShrinesFilename = 'global\\excel\\base\\shrines.txt';

function applyDurationChanges(rows) {
  if (!config.enabled) return;

  rows.forEach((row) => {
    const skill = row['skill']?.trim().toLowerCase();

    // === Barbarian: Shout ===
    if (config.shout && skill === 'shout') {
      // Param3 is base duration
	  // Param4 is duration increase per skill point
      row.Param3 = '720000'; // <-- replace this with duration in seconds multiplied by 25
      row.Param4 = '250'; // <-- replace this with duration in seconds multiplied by 25
    }

    // === Barbarian: Battle Orders ===
    if (config.battleorders && skill === 'battle orders') {
      // Param1 is base duration
	  // Param2 is duration increase per skill point
      row.Param1 = '720000'; // <-- replace this with duration in seconds multiplied by 25
      row.Param2 = '250'; // <-- replace this with duration in seconds multiplied by 25
    }

    // === Barbarian: Battle Command ===
    if (config.battlecommand && skill === 'battle command') {
      // Param1 is base duration
	  // Param2 is duration increase per skill point
      row.Param1 = '720000'; // <-- replace this with duration in seconds multiplied by 25
      row.Param2 = '250'; // <-- replace this with duration in seconds multiplied by 25
    }

    // === Assassin: Fade ===
    if (config.fade && skill === 'fade') {
      // Param5 is base duration
	  // Param6 is duration increase per skill point
      row.Param5 = '720000'; // <-- replace this with duration in seconds multiplied by 25
      row.Param6 = '300'; // <-- replace this with duration in seconds multiplied by 25
    }

    // === Assassin: Burst of Speed ===
    if (config.burst && skill === 'quickness') {
      // Param5 is base duration
	  // Param6 is duration increase per skill point
      row.Param5 = '720000'; // <-- replace this with duration in seconds multiplied by 25
      row.Param6 = '300'; // <-- replace this with duration in seconds multiplied by 25
    }

    // === Assassin: Venom ===
    if (config.venom && skill === 'venom') {
      // Param1 is base duration
	  // Param2 is duration increase per skill point
      row.Param1 = '720000'; // <-- replace this with duration in seconds multiplied by 
      row.Param2 = '300'; // <-- replace this with duration in seconds multiplied by 
    }
	
    // === Assassin: Blade Shield ===
    if (config.bladeshield && skill === 'blade shield') {
      // Param1 is base duration
	  // Param2 is duration increase per skill point
      row.Param1 = '720000'; // <-- replace this with duration in seconds multiplied by 25
      row.Param2 = '300'; // <-- replace this with duration in seconds multiplied by 25
    }

    // === Sorceress: Frozen Armor ===
    if (config.frozenarmor && skill === 'frozen armor') {
      // Param3 is base duration
	  // Param4 is duration increase per skill point
      row.Param3 = '720000'; // <-- replace this with duration in seconds multiplied by 25
      row.Param4 = '300'; // <-- replace this with duration in seconds multiplied by 25
    }

    // === Sorceress: Shiver Armor ===
    if (config.shiverarmor && skill === 'shiver armor') {
      // Param3 is base duration
	  // Param4 is duration increase per skill point
      row.Param3 = '720000'; // <-- replace this with duration in seconds multiplied by 25
      row.Param4 = '300'; // <-- replace this with duration in seconds multiplied by 25
    }

    // === Sorceress: Chilling Armor ===
    if (config.chillingarmor && skill === 'chilling armor') {
      // Param3 is base duration
	  // Param4 is duration increase per skill point
      row.Param3 = '720000'; // <-- replace this with duration in seconds multiplied by 25
      row.Param4 = '300'; // <-- replace this with duration in seconds multiplied by 25
    }

    // === Sorceress: Thunder Storm ===
    if (config.thunderstorm && skill === 'thunder storm') {
      // Param1 is base duration
	  // Param2 is duration increase per skill point
      row.Param1 = '720000'; // <-- replace this with duration in seconds multiplied by 25
      row.Param2 = '600'; // <-- replace this with duration in seconds multiplied by 25
    }

    // === Sorceress: Energy Shield ===
    if (config.energyshield && skill === 'energy shield') {
      // Param1 is base duration
	  // Param2 is duration increase per skill point
      row.Param1 = '720000'; // <-- replace this with duration in seconds multiplied by 25
      row.Param2 = '600'; // <-- replace this with duration in seconds multiplied by 25
    }

    // === Sorceress: Enchant ===
    if (config.enchant && skill === 'enchant') {
      // Param1 is base duration
	  // Param2 is duration increase per skill point
      row.Param1 = '720000'; // <-- replace this with duration in seconds multiplied by 25
      row.Param2 = '600'; // <-- replace this with duration in seconds multiplied by 25
    }
	
    // === Paladin: Holy Shield ===
    if (config.holyshield && skill === 'holy shield') {
      // Param1 is base duration
	  // Param2 is duration increase per skill point
      row.Param1 = '720000'; // <-- replace this with duration in seconds multiplied by 25
      row.Param2 = '600'; // <-- replace this with duration in seconds multiplied by 25
    }
	
	// === Druid: Feral Rage ===
    if (config.feralrage && skill === 'feral rage') {
      // Param1 is base duration
      row.Param1 = '720000'; // <-- replace this with duration in seconds multiplied by 25
    }

	// === Druid: Maul ===
    if (config.maul && skill === 'maul') {
      // Param4 is base duration
      row.Param4 = '720000'; // <-- replace this with duration in seconds multiplied by 25
    }
	
	// === Druid: Lycanthropy ===
    if (config.lycanthropy && skill === 'shape shifting') {
      // Param1 is base duration
	  // Param2 is duration increase per skill point
      row.Param1 = '720000'; // <-- replace this with duration in seconds multiplied by 25
      row.Param2 = '600'; // <-- replace this with duration in seconds multiplied by 25
    }
	
	// === Amazon: Inner Sight ===
    if (config.innersight && skill === 'inner sight') {
      // Param3 is base duration
	  // Param4 is duration increase per skill point
      row.Param3 = '720000'; // <-- replace this with duration in seconds multiplied by 25
      row.Param4 = '100'; // <-- replace this with duration in seconds multiplied by 25
    }
	
	// === Amazon: Slow Missiles ===
    if (config.slowmissiles && skill === 'slow missiles') {
      // Param3 is base duration
	  // Param4 is duration increase per skill point
      row.Param3 = '720000'; // <-- replace this with duration in seconds multiplied by 25
      row.Param4 = '150'; // <-- replace this with duration in seconds multiplied by 25
    }
		
﻿    // === Warlock: Consume ===
    if (config.consume && skill === 'consume') {
      // Param1 is base duration
      row.Param1 = '720000'; // <-- replace this with duration in seconds multiplied by 25
    }

    // === Warlock: Eldritch Blast ===
    if (config.eldritchblast && skill === 'eldritch blast') {
      // Param3 is base duration
      row.Param3 = '720000'; // <-- replace this with duration in seconds multiplied by 25
    }

    // === Warlock: Hex Bane ===
    if (config.hexbane && skill === 'hex bane') {
      // Param3 is base duration
      row.Param3 = '720000'; // <-- replace this with duration in seconds multiplied by 25
    }

    // === Warlock: Hex Siphon ===
    if (config.hexsiphon && skill === 'hex siphon') {
      // Param3 is base duration
      row.Param3 = '720000'; // <-- replace this with duration in seconds multiplied by 25
    }

    // === Warlock: Hex Purge ===
    if (config.hexpurge && skill === 'hex purge') {
      // Param3 is base duration
      row.Param3 = '720000'; // <-- replace this with duration in seconds multiplied by 25
    }

  });
}

function applyShrineDurations(shrinesRows) {
  if (!config.shrines_enabled) return;

  shrinesRows.forEach((row) => {
    const shrineCode = row['Code']?.trim(); // Using 'Code' column to match shrine type

    if (shrineCode === '6' && config.shrines_armor_minutes >= 1) {
      row['Duration in frames'] = (config.shrines_armor_minutes * 60 * 25).toString();
    }
    if (shrineCode === '7' && config.shrines_combat_minutes >= 1) {
      row['Duration in frames'] = (config.shrines_combat_minutes * 60 * 25).toString();
    }
    if (shrineCode === '8' && config.shrines_resistfire_minutes >= 1) {
      row['Duration in frames'] = (config.shrines_resistfire_minutes * 60 * 25).toString();
    }
    if (shrineCode === '9' && config.shrines_resistcold_minutes >= 1) {
      row['Duration in frames'] = (config.shrines_resistcold_minutes * 60 * 25).toString();
    }
    if (shrineCode === '10' && config.shrines_resistlightning_minutes >= 1) {
      row['Duration in frames'] = (config.shrines_resistlightning_minutes * 60 * 25).toString();
    }
    if (shrineCode === '11' && config.shrines_resistpoison_minutes >= 1) {
      row['Duration in frames'] = (config.shrines_resistpoison_minutes * 60 * 25).toString();
    }
    if (shrineCode === '12' && config.shrines_skill_minutes >= 1) {
      row['Duration in frames'] = (config.shrines_skill_minutes * 60 * 25).toString();
    }
    if (shrineCode === '13' && config.shrines_manarecharge_minutes >= 1) {
      row['Duration in frames'] = (config.shrines_manarecharge_minutes * 60 * 25).toString();
    }
    if (shrineCode === '14' && config.shrines_stamina_minutes >= 1) {
      row['Duration in frames'] = (config.shrines_stamina_minutes * 60 * 25).toString();
    }
    if (shrineCode === '15' && config.shrines_experience_minutes >= 1) {
      row['Duration in frames'] = (config.shrines_experience_minutes * 60 * 25).toString();
    }
  });
}

// Apply skills.txt changes
applyDurationChanges(skills.rows);
applyDurationChanges(baseSkills.rows);

// Apply shrines.txt changes
const shrines = D2RMM.readTsv(shrinesFilename);
applyShrineDurations(shrines.rows);
D2RMM.writeTsv(shrinesFilename, shrines);

// Write shrines.txt changes
const baseShrines = D2RMM.readTsv(baseShrinesFilename);
applyShrineDurations(baseShrines.rows);
D2RMM.writeTsv(baseShrinesFilename, baseShrines);

// Write skill.txt changes
D2RMM.writeTsv(skillsFilename, skills);
D2RMM.writeTsv(baseSkillsFilename, baseSkills);