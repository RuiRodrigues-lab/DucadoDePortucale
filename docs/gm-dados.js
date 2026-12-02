// Dados do ecrã do GM: as fichas dos adversários de tier 1 do SRD 2.0 e as tabelas de nomes do Ducado.
// GERADO por _mapa/gm_dados.py (privado) a partir do SRD e do NOMES-DUCADO.md: não editar à mão.
// This file includes materials from the Daggerheart System Reference Document 2.0, © Critical Role, LLC, under the DPCGL.
window.GM_DADOS =
{
 "adversarios": [
  {
   "nome": "Acid Burrower",
   "tipo": "Solo",
   "descricao": "A horse-sized insect with digging claws and acidic blood.",
   "motivos": "Burrow, drag away, feed, reposition",
   "dificuldade": 14,
   "limiares": "8/15",
   "hp": 8,
   "stress": 3,
   "atk": "+3",
   "ataque": "Claws",
   "alcance": "Very Close",
   "dano": "1d12+2 phy",
   "experiencia": "Tremor Sense +2",
   "features": [
    {
     "nome": "Relentless (3)",
     "tipo": "Passive",
     "texto": "The Burrower can be spotlighted up to three times per GM turn. Spend Fear as usual to spotlight them."
    },
    {
     "nome": "Earth Eruption",
     "tipo": "Action",
     "texto": "Mark a Stress to have the Burrower burst out of the ground. All creatures within Very Close range must succeed on an Agility Reaction Roll or be knocked over, making them Vulnerable until they next act."
    },
    {
     "nome": "Spit Acid",
     "tipo": "Action",
     "texto": "Make an attack against all targets in front of the Burrower within Close range. Targets the Burrower succeeds against take 2d6 physical damage and must mark an Armor Slot without receiving its benefits (they can still use armor to reduce the damage). If they can’t mark an Armor Slot, they must mark an additional HP and you gain a Fear."
    },
    {
     "nome": "Acid Bath",
     "tipo": "Reaction",
     "texto": "When the Burrower takes Severe damage, all creatures within Close range are bathed in their acidic blood, taking 1d10 physical damage. This splash covers the ground within Very Close range with blood, and all creatures other than the Burrower who move through it take 1d6 physical damage."
    }
   ]
  },
  {
   "nome": "Ahuizotl",
   "tipo": "Skulk",
   "descricao": "A doglike ambush predator that has a clawed hand on the end of a long prehensile tail and drags victims into rivers to drown them.",
   "motivos": "Ambush, drown, restrain",
   "dificuldade": 12,
   "limiares": "5/9",
   "hp": 4,
   "stress": 3,
   "atk": "+2",
   "ataque": "Bite",
   "alcance": "Melee",
   "dano": "1d6+2 phy",
   "experiencia": "Stealth +2, Swimming +2",
   "features": [
    {
     "nome": "Aquatic Attacker",
     "tipo": "Passive",
     "texto": "When the Ahuizotl attacks from the water, it has advantage on the attack and deals an extra 1d6 damage."
    },
    {
     "nome": "Tail Swat",
     "tipo": "Action",
     "texto": "Mark a Stress to make an attack against a target within Very Close range. On a success, deal 1d8+2 physical damage."
    },
    {
     "nome": "Drag and Bag",
     "tipo": "Action",
     "texto": "Spend a Fear to have the Ahuizotl grab a target within Close range with its tail, pull the target into Melee range, and temporarily Restrain them. The Ahuizotl has advantage on attacks against targets Restrained in this way."
    }
   ]
  },
  {
   "nome": "Archer Guard",
   "tipo": "Ranged",
   "descricao": "A tall guard bearing a longbow and quiver with arrows fletched in the settlement’s colors.",
   "motivos": "Arrest, close gates, make it through the day, pin down",
   "dificuldade": 10,
   "limiares": "4/8",
   "hp": 3,
   "stress": 2,
   "atk": "+1",
   "ataque": "Longbow",
   "alcance": "Far",
   "dano": "1d8+3 phy",
   "experiencia": "Local Knowledge +3",
   "features": [
    {
     "nome": "Hobbling Shot",
     "tipo": "Action",
     "texto": "Make an attack against a target within Far range. On a success, mark a Stress to deal 1d12+3 physical damage. If the target marks HP from this attack, they have disadvantage on Agility Rolls until they clear at least 1 HP."
    }
   ]
  },
  {
   "nome": "Atototl",
   "tipo": "Standard",
   "descricao": "A majestic green water bird that has a ten-foot wingspan and is hunted for the fortune-telling stone inside their stomach.",
   "motivos": "Avoid, escape, misdirect",
   "dificuldade": 12,
   "limiares": "8/12",
   "hp": 5,
   "stress": 3,
   "atk": "+1",
   "ataque": "Talons",
   "alcance": "Melee",
   "dano": "1d8+1 phy",
   "experiencia": "Flight +3, Jungles +3",
   "features": [
    {
     "nome": "Wind Lord",
     "tipo": "Passive",
     "texto": "While the Atototl is flying, attacks against it is made with disadvantage."
    },
    {
     "nome": "Stone of Omens",
     "tipo": "Passive",
     "texto": "Inside the Atototl is a stone that foretells good or ill fortune, depending on its color. A PC who searches the Atototl’s remains finds the stone and makes a fate roll. On an even result, the PC gains Hope equal to half the result, which they can distribute among the PCs however they wish. On an odd result, you gain Fear equal to half the result."
    },
    {
     "nome": "Archer’s Bane",
     "tipo": "Reaction",
     "texto": "When a creature beyond Very Close range would deal damage to the Atototl with a weapon attack, you can spend a Fear to make an attack roll against them. On a success, whirling winds reflect the attack and deal the attacker’s damage back to them."
    }
   ]
  },
  {
   "nome": "Bear",
   "tipo": "Bruiser",
   "descricao": "A large bear with thick fur and powerful claws.",
   "motivos": "Climb, defend territory, pummel, track",
   "dificuldade": 14,
   "limiares": "9/17",
   "hp": 7,
   "stress": 2,
   "atk": "+1",
   "ataque": "Claws",
   "alcance": "Melee",
   "dano": "1d8+3 phy",
   "experiencia": "Ambusher +3, Keen Senses +2",
   "features": [
    {
     "nome": "Overwhelming Force",
     "tipo": "Passive",
     "texto": "Targets who mark HP from the Bear’s standard attack are knocked back to Very Close range."
    },
    {
     "nome": "Bite",
     "tipo": "Action",
     "texto": "Mark a Stress to make an attack against a target within Melee range. On a success, deal 3d4+10 physical damage and the target is Restrained until they break free with a successful Strength Roll."
    },
    {
     "nome": "Momentum",
     "tipo": "Reaction",
     "texto": "When the Bear makes a successful attack against a PC, you gain a Fear."
    }
   ]
  },
  {
   "nome": "Bladed Guard",
   "tipo": "Standard",
   "descricao": "An armored guard bearing a sword and shield painted in the settlement’s colors.",
   "motivos": "Arrest, close gates, make it through the day, pin down",
   "dificuldade": 12,
   "limiares": "5/9",
   "hp": 5,
   "stress": 2,
   "atk": "+1",
   "ataque": "Longsword",
   "alcance": "Melee",
   "dano": "1d6+1 phy",
   "experiencia": "Local Knowledge +3",
   "features": [
    {
     "nome": "Shield Wall",
     "tipo": "Passive",
     "texto": "A creature who tries to move within Very Close range of the Guard must succeed on an Agility Roll. If additional Bladed Guards are standing in a line alongside the first, and each is within Melee range of another guard in the line, the Difficulty increases by the total number of guards in that line."
    },
    {
     "nome": "Detain",
     "tipo": "Action",
     "texto": "Make an attack against a target within Very Close range. On a success, mark a Stress to Restrain the target until they break free with a successful attack, Finesse Roll, or Strength Roll."
    }
   ]
  },
  {
   "nome": "Brawny Zombie",
   "tipo": "Bruiser",
   "descricao": "A large corpse, decay-bloated and angry.",
   "motivos": "Crush, destroy, hail debris, slam",
   "dificuldade": 10,
   "limiares": "8/15",
   "hp": 7,
   "stress": 4,
   "atk": "+2",
   "ataque": "Slam",
   "alcance": "Very Close",
   "dano": "1d12+3 phy",
   "experiencia": "Collateral Damage +2, Throw +4",
   "features": [
    {
     "nome": "Slow",
     "tipo": "Passive",
     "texto": "When you spotlight the Zombie and they don’t have a token on their stat block, they can’t act yet. Place a token on their stat block and describe what they’re preparing to do. When you spotlight the Zombie and they have a token on their stat block, clear the token and they can act."
    },
    {
     "nome": "Rend Asunder",
     "tipo": "Action",
     "texto": "Make a standard attack with advantage against a target the Zombie has Restrained. On a success, the attack deals direct damage."
    },
    {
     "nome": "Rip and Tear",
     "tipo": "Reaction",
     "texto": "When the Zombies makes a successful standard attack, you can mark a Stress to temporarily Restrain the target and force them to mark 2 Stress."
    }
   ]
  },
  {
   "nome": "Bugboar",
   "tipo": "Bruiser",
   "descricao": "A large bipedal creature that has a tusked snout and coarse fur.",
   "motivos": "Ambush, bully, seek carnage and shiny things",
   "dificuldade": 13,
   "limiares": "8/15",
   "hp": 5,
   "stress": 3,
   "atk": "+1",
   "ataque": "Spiked Mace",
   "alcance": "Very Close",
   "dano": "1d8+6 phy",
   "experiencia": "Traps +3",
   "features": [
    {
     "nome": "Surprise!",
     "tipo": "Passive",
     "texto": "If the Bugboar makes its first attack in a scene before it’s marked HP or Stress, it has advantage on the attack and deals an extra 1d8 damage."
    },
    {
     "nome": "Brutal",
     "tipo": "Reaction",
     "texto": "When the Bugboar makes a successful standard attack, you can mark a Stress to deal an extra 1d6 damage."
    },
    {
     "nome": "Warheart",
     "tipo": "Reaction",
     "texto": "When a condition would be imposed on the Bugboar, you can spend a Fear to negate it."
    }
   ]
  },
  {
   "nome": "Cave Ogre",
   "tipo": "Solo",
   "descricao": "A massive humanoid who sees all sapient life as food.",
   "motivos": "Bite off heads, feast, rip limbs, stomp, throw enemies",
   "dificuldade": 13,
   "limiares": "8/15",
   "hp": 8,
   "stress": 3,
   "atk": "+1",
   "ataque": "Club",
   "alcance": "Very Close",
   "dano": "1d10+2 phy",
   "experiencia": "Throw +2",
   "features": [
    {
     "nome": "Ramp Up",
     "tipo": "Passive",
     "texto": "You must spend a Fear to spotlight the Ogre. While spotlighted, they can make their standard attack against all targets within range."
    },
    {
     "nome": "Bone Breaker",
     "tipo": "Passive",
     "texto": "The Ogre’s attacks deal direct damage."
    },
    {
     "nome": "Hail of Boulders",
     "tipo": "Action",
     "texto": "Mark a Stress to pick up heavy objects and throw them at all targets in front of the Ogre within Far range. Make an attack against these targets. Targets the Ogre succeeds against take 1d10+2 physical damage. If they succeed against more than one target, you gain a Fear."
    },
    {
     "nome": "Rampaging Fury",
     "tipo": "Reaction",
     "texto": "When the Ogre marks 2 or more HP, they can rampage. Move the Ogre to a point within Close range and deal 2d6+3 direct physical damage to all targets in their path."
    }
   ]
  },
  {
   "nome": "Common Ruffian",
   "tipo": "Standard",
   "descricao": "A local laborer or artisan pushed by circumstances to assail others.",
   "motivos": "Do violence, seek security and survival",
   "dificuldade": 12,
   "limiares": "6/10",
   "hp": 4,
   "stress": 4,
   "atk": "+0",
   "ataque": "Improvised Weapon",
   "alcance": "Melee",
   "dano": "1d8 phy",
   "experiencia": "Desperate +3",
   "features": [
    {
     "nome": "Group Attack",
     "tipo": "Action",
     "texto": "Spend a Fear to choose a target and spotlight all Ruffians within Close range of them. The Ruffians move into Melee range of the target and make one shared attack roll. On a success, they deal 1d8 physical damage each. Combine this damage."
    },
    {
     "nome": "Survival Instinct",
     "tipo": "Reaction",
     "texto": "When the Ruffian marks half their HP, roll a d6. On a result of 4 or higher, the Ruffian flees the scene. Otherwise, you gain a Fear."
    }
   ]
  },
  {
   "nome": "Construct",
   "tipo": "Solo",
   "descricao": "A roughly humanoid being of stone and steel, assembled and animated by magic.",
   "motivos": "Destroy environment, serve creator, smash target, trample groups",
   "dificuldade": 13,
   "limiares": "7/15",
   "hp": 9,
   "stress": 4,
   "atk": "+4",
   "ataque": "Fist Slam",
   "alcance": "Melee",
   "dano": "1d20 phy",
   "experiencia": "",
   "features": [
    {
     "nome": "Relentless (2)",
     "tipo": "Passive",
     "texto": "The Construct can be spotlighted up to two times per GM turn. Spend Fear as usual to spotlight them."
    },
    {
     "nome": "Weak Structure",
     "tipo": "Passive",
     "texto": "When the Construct marks HP from physical damage, they must mark an additional HP."
    },
    {
     "nome": "Trample",
     "tipo": "Action",
     "texto": "Mark a Stress to make an attack against all targets in the Construct’s path when they move. Targets the Construct succeeds against take 1d8 physical damage."
    },
    {
     "nome": "Overload",
     "tipo": "Reaction",
     "texto": "Before rolling damage for the Construct’s attack, you can mark a Stress to gain a +10 bonus to the damage roll. The Construct can then take the spotlight again."
    },
    {
     "nome": "Death Quake",
     "tipo": "Reaction",
     "texto": "When the Construct marks their last HP, the magic powering them ruptures in an explosion of force. Make an attack with advantage against all targets within Very Close range. Targets the Construct succeeds against take 1d12+2 magic damage."
    }
   ]
  },
  {
   "nome": "Courtier",
   "tipo": "Social",
   "descricao": "An ambitious and ostentatiously dressed socialite.",
   "motivos": "Discredit, gain favor, maneuver, scheme",
   "dificuldade": 12,
   "limiares": "4/8",
   "hp": 3,
   "stress": 4,
   "atk": "-4",
   "ataque": "Daggers",
   "alcance": "Melee",
   "dano": "1d4+2 phy",
   "experiencia": "Socialite +3",
   "features": [
    {
     "nome": "Mockery",
     "tipo": "Action",
     "texto": "Mark a Stress to say something mocking and force a target within Close range to make a Presence Reaction Roll (14) to see if they can save face. On a failure, the target must mark 2 Stress and is Vulnerable until the scene ends."
    },
    {
     "nome": "Scapegoat",
     "tipo": "Action",
     "texto": "Spend a Fear and target a PC. The Courtier convinces a crowd or prominent individual that the target is the cause of their current conflict or misfortune."
    }
   ]
  },
  {
   "nome": "Darkweave Crawler",
   "tipo": "Minion",
   "descricao": "A spider the size of a human head, woven out of shadow-silk.",
   "motivos": "Hide in shadow, strike the unwary, wait for an opening",
   "dificuldade": 10,
   "limiares": "None",
   "hp": 1,
   "stress": 1,
   "atk": "-2",
   "ataque": "Bite",
   "alcance": "Melee",
   "dano": "2 phy",
   "experiencia": "Darkness +3",
   "features": [
    {
     "nome": "Minion (3)",
     "tipo": "Passive",
     "texto": "The Crawler is defeated when it takes any damage. For every 3 damage a PC deals to the Crawler, the PC defeats an additional Minion within range the attack would succeed against."
    },
    {
     "nome": "Skin-Crawling",
     "tipo": "Action",
     "texto": "Spend a Fear to force all PCs within Melee range of the Crawler to mark a Stress."
    },
    {
     "nome": "Group Attack",
     "tipo": "Action",
     "texto": "Spend a Fear to choose a target and spotlight all Darkweave Crawlers within Close range of them. Those Minions move into Melee range of the target and make one shared attack roll. On a success, they deal 2 physical damage each. Combine this damage."
    },
    {
     "nome": "Darkweave Venom",
     "tipo": "Reaction",
     "texto": "When the Crawler makes a successful attack, you can mark a Stress to Exhaust the target until they succeed on a Strength Roll (9). While Exhausted, the target must mark a Stress each time they make an action roll."
    }
   ]
  },
  {
   "nome": "Darkweave Queen",
   "tipo": "Solo",
   "descricao": "A wagon-sized spider woven from shadow-silk by a long-forgotten god. Each of her many eyes bears the face of a different victim.",
   "motivos": "Ambush prey, climb the walls and ceiling, misdirect, paralyze, stash bodies away for later, steal faces",
   "dificuldade": 14,
   "limiares": "8/15",
   "hp": 9,
   "stress": 4,
   "atk": "+3",
   "ataque": "Spider Bite",
   "alcance": "Very Close",
   "dano": "1d12+4 phy",
   "experiencia": "Giant-Sized +3, Hunter +3",
   "features": [
    {
     "nome": "Relentless (3)",
     "tipo": "Passive",
     "texto": "The Queen can be spotlighted up to three times per GM turn. Spend Fear as usual to spotlight her."
    },
    {
     "nome": "Terrifying",
     "tipo": "Passive",
     "texto": "When a PC fails an attack roll against the Queen, you gain a Fear."
    },
    {
     "nome": "Den Mother",
     "tipo": "Action",
     "texto": "Once per scene, spend 2 Fear to summon up to two Darkweave adversaries (other than Darkweave Queens), who appear within Close range and immediately take the spotlight."
    },
    {
     "nome": "Quicker Than She Looks",
     "tipo": "Action",
     "texto": "Spend a Fear to move up to Far range and make a standard attack with advantage."
    },
    {
     "nome": "Darkfang Envenomation",
     "tipo": "Reaction",
     "texto": "When the Queen succeeds on a standard attack, you can spend a Fear to make the target Vulnerable and Restrained until they succeed on a Strength Roll (12) or take a rest."
    }
   ]
  },
  {
   "nome": "Darkweave Spinner",
   "tipo": "Standard",
   "descricao": "A boar-sized arachnid woven from primordial shadow-silk.",
   "motivos": "Bite, stick to the darkness",
   "dificuldade": 12,
   "limiares": "6/9",
   "hp": 4,
   "stress": 3,
   "atk": "+1",
   "ataque": "Fangs",
   "alcance": "Melee",
   "dano": "1d8+1 phy",
   "experiencia": "Holes +2, Webs +2",
   "features": [
    {
     "nome": "Wrap in Shadow-Silk",
     "tipo": "Action",
     "texto": "Mark a Stress to make an attack against a target within Melee range. On a success, the target is Vulnerable and Restrained until they succeed on a Strength Roll (10)."
    },
    {
     "nome": "Shadow Fang",
     "tipo": "Reaction",
     "texto": "When the Spinner makes a successful attack against a target within Melee range, you can spend a Fear to make the target Shaky until they succeed on an Instinct Roll (10). While Shaky, the target has disadvantage on attack rolls."
    }
   ]
  },
  {
   "nome": "Darkweave Swarmlings",
   "tipo": "Horde",
   "descricao": "A teeming swarm of tiny spiders woven out of shadow-silk.",
   "motivos": "Burst out of holes, climb up legs, crawl into ears, scuttle under clothes",
   "dificuldade": 9,
   "limiares": "4/8",
   "hp": 8,
   "stress": 4,
   "atk": "+0",
   "ataque": "Nibble",
   "alcance": "Melee",
   "dano": "1d8 phy",
   "experiencia": "Climb +2",
   "features": [
    {
     "nome": "Horde (1d4)",
     "tipo": "Passive",
     "texto": "When the Swarmlings have marked half or more of their HP, their standard attack deals 1d4 physical damage instead. “Get ’em Off, Get ’em Off!” - Reaction: When an attack from the Swarmlings causes a target to mark HP, you can mark a Stress to make the target temporarily Covered in Spiders. While Covered in Spiders, the target must roll a d6 when they make an action roll. On a result of 4 or higher, they must mark a Stress or you gain a Fear."
    }
   ],
   "porHP": 8
  },
  {
   "nome": "Deeproot Defender",
   "tipo": "Bruiser",
   "descricao": "A burly vegetable-person with grasping vines.",
   "motivos": "Ambush, grab, protect, pummel",
   "dificuldade": 10,
   "limiares": "8/14",
   "hp": 7,
   "stress": 3,
   "atk": "+2",
   "ataque": "Vines",
   "alcance": "Close",
   "dano": "1d8+3 phy",
   "experiencia": "Huge +3",
   "features": [
    {
     "nome": "Ground Slam",
     "tipo": "Action",
     "texto": "Slam the ground, knocking all targets within Very Close range back to Far range. Each target knocked back this way must mark a Stress."
    },
    {
     "nome": "Grab and Drag",
     "tipo": "Action",
     "texto": "Make an attack against a target within Close range. On a success, spend a Fear to pull them into Melee range, deal 1d6+2 physical damage, and Restrain them until the Defender takes Severe damage."
    }
   ]
  },
  {
   "nome": "Dire Wolf",
   "tipo": "Skulk",
   "descricao": "A large wolf with menacing teeth, seldom encountered alone.",
   "motivos": "Defend territory, harry, protect pack, surround, trail",
   "dificuldade": 12,
   "limiares": "5/9",
   "hp": 4,
   "stress": 3,
   "atk": "+2",
   "ataque": "Claws",
   "alcance": "Melee",
   "dano": "1d6+2 phy",
   "experiencia": "Keen Senses +3",
   "features": [
    {
     "nome": "Pack Tactics",
     "tipo": "Passive",
     "texto": "If the Wolf makes a successful standard attack and another Dire Wolf is within Melee range of the target, deal 1d6+5 physical damage instead of their standard damage and you gain a Fear."
    },
    {
     "nome": "Hobbling Strike",
     "tipo": "Action",
     "texto": "Mark a Stress to make an attack against a target within Melee range. On a success, deal 3d4+10 direct physical damage and make them Vulnerable until they clear at least 1 HP."
    }
   ]
  },
  {
   "nome": "Elk",
   "tipo": "Skulk",
   "descricao": "A large deer.",
   "motivos": "Bound away, graze, rut, sense danger",
   "dificuldade": 13,
   "limiares": "4/8",
   "hp": 3,
   "stress": 2,
   "atk": "+0",
   "ataque": "Antlers",
   "alcance": "Melee",
   "dano": "1d8+1 phy",
   "experiencia": "Keen Senses +3, Run +3",
   "features": [
    {
     "nome": "Headbutt",
     "tipo": "Passive",
     "texto": "When the Elk moves from Close range or farther before making a standard attack, it deals 1d12+2 physical damage instead of its standard damage."
    },
    {
     "nome": "Bolt",
     "tipo": "Reaction",
     "texto": "When the Elk marks a HP or Stress, it must succeed on a Reaction Roll (10) or flee the scene."
    }
   ]
  },
  {
   "nome": "Falcon",
   "tipo": "Skulk",
   "descricao": "A bird of prey that has long, pointed wings and a notched beak.",
   "motivos": "Circle, clutch, dive, spy",
   "dificuldade": 12,
   "limiares": "5/8",
   "hp": 3,
   "stress": 3,
   "atk": "+2",
   "ataque": "Talons",
   "alcance": "Melee",
   "dano": "1d6+1 phy",
   "experiencia": "Keen Senses +4, Fly +3",
   "features": [
    {
     "nome": "Nimble Flyer",
     "tipo": "Passive",
     "texto": "While flying, the Falcon gains a +3 bonus to its Difficulty."
    },
    {
     "nome": "Dive Bomb",
     "tipo": "Action",
     "texto": "Mark a Stress to make a standard attack against a target from above. The Falcon gains a +2 bonus to the attack and damage rolls."
    }
   ]
  },
  {
   "nome": "Giant Mosquitoes",
   "tipo": "Horde",
   "descricao": "Dozens of fist-sized mosquitoes, flying together for protection.",
   "motivos": "Fly away, harass, steal blood",
   "dificuldade": 10,
   "limiares": "5/9",
   "hp": 6,
   "stress": 3,
   "atk": "-2",
   "ataque": "Proboscis",
   "alcance": "Melee",
   "dano": "1d8+3 phy",
   "experiencia": "Camouflage +2",
   "features": [
    {
     "nome": "Horde (1d4+1)",
     "tipo": "Passive",
     "texto": "When the Mosquitoes have marked half or more of their HP, their standard attack deals 1d4+1 physical damage instead."
    },
    {
     "nome": "Flying",
     "tipo": "Passive",
     "texto": "While flying, the Mosquitoes have a +2 bonus to their Difficulty."
    },
    {
     "nome": "Bloodsucker",
     "tipo": "Reaction",
     "texto": "When the Mosquitoes’ attack causes a target to mark HP, you can mark a Stress to force the target to mark an additional HP."
    }
   ],
   "porHP": 5
  },
  {
   "nome": "Giant Rat",
   "tipo": "Minion",
   "descricao": "A cat-sized rodent skilled at scavenging and survival.",
   "motivos": "Burrow, hunger, scavenge, wear down",
   "dificuldade": 10,
   "limiares": "None",
   "hp": 1,
   "stress": 1,
   "atk": "-4",
   "ataque": "Claws",
   "alcance": "Melee",
   "dano": "1 phy",
   "experiencia": "Keen Senses +3",
   "features": [
    {
     "nome": "Minion (3)",
     "tipo": "Passive",
     "texto": "The Rat is defeated when they take any damage. For every 3 damage a PC deals to the Rat, defeat an additional Minion within range the attack would succeed against."
    },
    {
     "nome": "Group Attack",
     "tipo": "Action",
     "texto": "Spend a Fear to choose a target and spotlight all Giant Rats within Close range of them. Those Minions move into Melee range of the target and make one shared attack roll. On a success, they deal 1 physical damage each. Combine this damage."
    }
   ]
  },
  {
   "nome": "Giant Scorpion",
   "tipo": "Bruiser",
   "descricao": "A human-sized arachnid with tearing claws and a stinging tail.",
   "motivos": "Ambush, feed, grapple, poison",
   "dificuldade": 13,
   "limiares": "7/13",
   "hp": 6,
   "stress": 3,
   "atk": "+1",
   "ataque": "Pincers",
   "alcance": "Melee",
   "dano": "1d12+2 phy",
   "experiencia": "Camouflage +2",
   "features": [
    {
     "nome": "Double Strike",
     "tipo": "Action",
     "texto": "Mark a Stress to make a standard attack against two targets within Melee range."
    },
    {
     "nome": "Venomous Stinger",
     "tipo": "Action",
     "texto": "Make an attack against a target within Very Close range. On a success, spend a Fear to deal 1d4+4 physical damage and Poison them until their next rest or they succeed on a Knowledge Roll (16). While Poisoned, the target must roll a d6 before they make an action roll. On a result of 4 or lower, they must mark a Stress."
    },
    {
     "nome": "Momentum",
     "tipo": "Reaction",
     "texto": "When the Scorpion makes a successful attack against a PC, you gain a Fear."
    }
   ]
  },
  {
   "nome": "Glass Snake",
   "tipo": "Standard",
   "descricao": "A clear serpent with a massive head that leaves behind a glass shard trail wherever they go.",
   "motivos": "Climb, feed, keep distance, scare",
   "dificuldade": 14,
   "limiares": "6/10",
   "hp": 5,
   "stress": 3,
   "atk": "+2",
   "ataque": "Glass Fangs",
   "alcance": "Very Close",
   "dano": "1d8+2 phy",
   "experiencia": "",
   "features": [
    {
     "nome": "Armor-Shredding Shards",
     "tipo": "Passive",
     "texto": "After a successful attack against the Snake within Melee range, the attacker must mark an Armor Slot. If they can’t mark an Armor Slot, they must mark an HP."
    },
    {
     "nome": "Spinning Serpent",
     "tipo": "Action",
     "texto": "Mark a Stress to make an attack against all targets within Very Close range. Targets the Snake succeeds against take 1d6+1 physical damage."
    },
    {
     "nome": "Spitter",
     "tipo": "Action",
     "texto": "Spend a Fear to introduce a d6 Spitter Die. When the Snake is in the spotlight, roll this die. On a result of 5 or higher, all targets in front of the Snake within Far range must succeed on an Agility Reaction Roll or take 1d4 physical damage. The Snake can take the spotlight a second time this GM turn."
    }
   ]
  },
  {
   "nome": "Green Ooze",
   "tipo": "Skulk",
   "descricao": "A moving mound of translucent green slime.",
   "motivos": "Camouflage, consume and multiply, creep up, envelop",
   "dificuldade": 8,
   "limiares": "5/10",
   "hp": 5,
   "stress": 2,
   "atk": "+1",
   "ataque": "Ooze Appendage",
   "alcance": "Melee",
   "dano": "1d6+1 mag",
   "experiencia": "Camouflage +3",
   "features": [
    {
     "nome": "Slow",
     "tipo": "Passive",
     "texto": "When you spotlight the Ooze and they don’t have a token on their stat block, they can’t act yet. Place a token on their stat block and describe what they’re preparing to do. When you spotlight the Ooze and they have a token on their stat block, clear the token and they can act."
    },
    {
     "nome": "Acidic Form",
     "tipo": "Passive",
     "texto": "When the Ooze makes a successful attack, the target must mark an Armor Slot without receiving its benefits (they can still use armor to reduce the damage). If they can’t mark an Armor Slot, they must mark an additional HP."
    },
    {
     "nome": "Envelop",
     "tipo": "Action",
     "texto": "Make a standard attack against a target within Melee range. On a success, the Ooze envelops them and the target must mark 2 Stress. The target must mark an additional Stress when they make an action roll. If the Ooze takes Severe damage, the target is freed."
    },
    {
     "nome": "Split",
     "tipo": "Reaction",
     "texto": "When the Ooze has 3 or more HP marked, you can spend a Fear to split them into two Tiny Green Oozes (with no marked HP or Stress). Immediately spotlight both of them."
    }
   ]
  },
  {
   "nome": "Grimmling Warband",
   "tipo": "Horde",
   "descricao": "A cluster of small, strange creatures wearing armor fashioned from trash and stolen housewares.",
   "motivos": "Ambush, celebrate a little too early, hit and run, infight, sabotage, sow chaos",
   "dificuldade": 12,
   "limiares": "5/11",
   "hp": 3,
   "stress": 2,
   "atk": "+1",
   "ataque": "Tailor’s Shears",
   "alcance": "Melee",
   "dano": "1d8+2 phy",
   "experiencia": "Traps +3",
   "features": [
    {
     "nome": "Horde (1d4+1)",
     "tipo": "Passive",
     "texto": "When the Warband has marked half or more of its HP, its standard attack deals 1d4+1 physical damage instead."
    },
    {
     "nome": "Cowardly",
     "tipo": "Reaction",
     "texto": "When the Warband marks its last Stress or an allied Leader is defeated, roll a d6. On a result of 2 or lower, the Warband flees the scene."
    }
   ],
   "porHP": 4
  },
  {
   "nome": "Harpy",
   "tipo": "Skulk",
   "descricao": "A fierce and foul-smelling bird with an eight-foot wingspan and the upper body and face of a human.",
   "motivos": "Defend nest, drop enemies from a great height, maraud from the air, screech incessantly",
   "dificuldade": 12,
   "limiares": "3/7",
   "hp": 3,
   "stress": 3,
   "atk": "+0",
   "ataque": "Talons",
   "alcance": "Melee",
   "dano": "1d8+1 phy",
   "experiencia": "Islands +3",
   "features": [
    {
     "nome": "Toxic Aura",
     "tipo": "Passive",
     "texto": "The Harpy emits a foul stench that renders all non-Harpies Vulnerable while within Very Close range."
    },
    {
     "nome": "Swooping Attack",
     "tipo": "Action",
     "texto": "Mark a Stress to have the Harpy move in a straight line to a point within Far range and make an attack against a target in the Harpy’s path. On a success, the Harpy deals 3d6 physical damage."
    }
   ]
  },
  {
   "nome": "Harrier",
   "tipo": "Standard",
   "descricao": "A nimble fighter armed with javelins.",
   "motivos": "Flank, harry, kite, profit",
   "dificuldade": 12,
   "limiares": "5/9",
   "hp": 3,
   "stress": 3,
   "atk": "+1",
   "ataque": "Javelin",
   "alcance": "Close",
   "dano": "1d6+2 phy",
   "experiencia": "Camouflage +2",
   "features": [
    {
     "nome": "Maintain Distance",
     "tipo": "Passive",
     "texto": "After making a standard attack, the Harrier can move anywhere within Far range."
    },
    {
     "nome": "Fall Back",
     "tipo": "Reaction",
     "texto": "When a creature moves into Melee range to make an attack, you can mark a Stress before the attack roll to move anywhere within Close range and make an attack against that creature. On a success, deal 1d10+2 physical damage."
    }
   ]
  },
  {
   "nome": "Head Guard",
   "tipo": "Leader",
   "descricao": "A seasoned guard with a mace, a whistle, and a bellowing voice.",
   "motivos": "Arrest, close gates, pin down, seek glory",
   "dificuldade": 15,
   "limiares": "7/13",
   "hp": 7,
   "stress": 3,
   "atk": "+4",
   "ataque": "Mace",
   "alcance": "Melee",
   "dano": "1d10+4 phy",
   "experiencia": "Commander +2, Local Knowledge +2",
   "features": [
    {
     "nome": "Rally Guards",
     "tipo": "Action",
     "texto": "Spend 2 Fear to spotlight the Head Guard and up to 2d4 allies within Far range."
    },
    {
     "nome": "On My Signal",
     "tipo": "Reaction",
     "texto": "Countdown (5). When the Head Guard is in the spotlight for the first time, activate the countdown. It ticks down when a PC makes an attack roll. When it triggers, all Archer Guards within Far range make a standard attack with advantage against the nearest target within their range. If any attacks succeed on the same target, combine their damage."
    },
    {
     "nome": "Momentum",
     "tipo": "Reaction",
     "texto": "When the Head Guard makes a successful attack against a PC, you gain a Fear."
    }
   ]
  },
  {
   "nome": "Jagged Knife Bandit",
   "tipo": "Standard",
   "descricao": "A cunning criminal in a cloak bearing one of the gang’s iconic knives.",
   "motivos": "Escape, profit, steal, throw smoke",
   "dificuldade": 12,
   "limiares": "8/14",
   "hp": 5,
   "stress": 3,
   "atk": "+1",
   "ataque": "Daggers",
   "alcance": "Melee",
   "dano": "1d8+1 phy",
   "experiencia": "Thief +2",
   "features": [
    {
     "nome": "Climber",
     "tipo": "Passive",
     "texto": "The Bandit climbs just as easily as they run."
    },
    {
     "nome": "From Above",
     "tipo": "Passive",
     "texto": "When the Bandit succeeds on a standard attack from above a target, they deal 1d10+1 physical damage instead of their standard damage."
    }
   ]
  },
  {
   "nome": "Jagged Knife Hexer",
   "tipo": "Support",
   "descricao": "A staff-wielding bandit in a cloak adorned with magical paraphernalia, using curses to vex their foes.",
   "motivos": "Command, hex, profit",
   "dificuldade": 13,
   "limiares": "5/9",
   "hp": 4,
   "stress": 4,
   "atk": "+2",
   "ataque": "Staff",
   "alcance": "Far",
   "dano": "1d6+2 mag",
   "experiencia": "Magical Knowledge +2",
   "features": [
    {
     "nome": "Curse",
     "tipo": "Action",
     "texto": "Choose a target within Far range and temporarily Curse them. While the target is Cursed, you can mark a Stress when that target rolls with Hope to make the roll be with Fear instead."
    },
    {
     "nome": "Chaotic Flux",
     "tipo": "Action",
     "texto": "Make an attack against up to three targets within Very Close range. Mark a Stress to deal 2d6+3 magic damage to targets the Hexer succeeded against."
    }
   ]
  },
  {
   "nome": "Jagged Knife Kneebreaker",
   "tipo": "Bruiser",
   "descricao": "An imposing brawler carrying a large club.",
   "motivos": "Grapple, intimidate, profit, steal",
   "dificuldade": 12,
   "limiares": "7/14",
   "hp": 7,
   "stress": 4,
   "atk": "-3",
   "ataque": "Club",
   "alcance": "Melee",
   "dano": "1d4+6 phy",
   "experiencia": "Thief +2, Unveiled Threats +3",
   "features": [
    {
     "nome": "I’ve Got ’Em",
     "tipo": "Passive",
     "texto": "Creatures Restrained by the Kneebreaker take double damage from attacks by other adversaries."
    },
    {
     "nome": "Hold Them Down",
     "tipo": "Action",
     "texto": "Make an attack against a target within Melee range. On a success, the target takes no damage but is Restrained and Vulnerable. The target can break free, clearing both conditions, with a successful Strength Roll or is freed automatically if the Kneebreaker takes Major or greater damage."
    }
   ]
  },
  {
   "nome": "Jagged Knife Lackey",
   "tipo": "Minion",
   "descricao": "A thief with simple clothes and small daggers, eager to prove themselves.",
   "motivos": "Escape, profit, throw smoke",
   "dificuldade": 9,
   "limiares": "None",
   "hp": 1,
   "stress": 1,
   "atk": "-2",
   "ataque": "Daggers",
   "alcance": "Melee",
   "dano": "2 phy",
   "experiencia": "Thief +2",
   "features": [
    {
     "nome": "Minion (3)",
     "tipo": "Passive",
     "texto": "The Lackey is defeated when they take any damage. For every 3 damage a PC deals to the Lackey, defeat an additional Minion within range the attack would succeed against."
    },
    {
     "nome": "Group Attack",
     "tipo": "Action",
     "texto": "Spend a Fear to choose a target and spotlight all Jagged Knife Lackeys within Close range of them. Those Minions move into Melee range of the target and make one shared attack roll. On a success, they deal 2 physical damage each. Combine this damage."
    }
   ]
  },
  {
   "nome": "Jagged Knife Lieutenant",
   "tipo": "Leader",
   "descricao": "A seasoned bandit in quality leathers with a strong voice and cunning eyes.",
   "motivos": "Bully, command, profit, reinforce",
   "dificuldade": 13,
   "limiares": "7/14",
   "hp": 6,
   "stress": 3,
   "atk": "+2",
   "ataque": "Javelin",
   "alcance": "Close",
   "dano": "1d8+3 phy",
   "experiencia": "Local Knowledge +2",
   "features": [
    {
     "nome": "Tactician",
     "tipo": "Action",
     "texto": "When you spotlight the Lieutenant, mark a Stress to also spotlight two allies within Close range."
    },
    {
     "nome": "More Where That Came From",
     "tipo": "Action",
     "texto": "Summon three Jagged Knife Lackeys, who appear at Far range."
    },
    {
     "nome": "Coup de Grace",
     "tipo": "Action",
     "texto": "Spend a Fear to make an attack against a Vulnerable target within Close range. On a success, deal 2d6+12 physical damage and the target must mark a Stress."
    },
    {
     "nome": "Momentum",
     "tipo": "Reaction",
     "texto": "When the Lieutenant makes a successful attack against a PC, you gain a Fear."
    }
   ]
  },
  {
   "nome": "Jagged Knife Shadow",
   "tipo": "Skulk",
   "descricao": "A nimble scoundrel bearing a wicked knife and utilizing shadow magic to isolate targets.",
   "motivos": "Ambush, conceal, divide, profit",
   "dificuldade": 12,
   "limiares": "4/8",
   "hp": 3,
   "stress": 3,
   "atk": "+1",
   "ataque": "Daggers",
   "alcance": "Melee",
   "dano": "1d4+4 phy",
   "experiencia": "Intrusion +3",
   "features": [
    {
     "nome": "Backstab",
     "tipo": "Passive",
     "texto": "When the Shadow succeeds on a standard attack that has advantage, they deal 1d6+6 physical damage instead of their standard damage."
    },
    {
     "nome": "Cloaked",
     "tipo": "Action",
     "texto": "Become Hidden until after the Shadow’s next attack. Attacks made while Hidden from this feature have advantage."
    }
   ]
  },
  {
   "nome": "Jagged Knife Sniper",
   "tipo": "Ranged",
   "descricao": "A lanky bandit striking from cover with a shortbow.",
   "motivos": "Ambush, hide, profit, reposition",
   "dificuldade": 13,
   "limiares": "4/7",
   "hp": 3,
   "stress": 2,
   "atk": "-1",
   "ataque": "Shortbow",
   "alcance": "Far",
   "dano": "1d10+2 phy",
   "experiencia": "Stealth +2",
   "features": [
    {
     "nome": "Unseen Strike",
     "tipo": "Passive",
     "texto": "If the Sniper is Hidden when they make a successful standard attack against a target, they deal 1d10+4 physical damage instead of their standard damage."
    }
   ]
  },
  {
   "nome": "Kelpie",
   "tipo": "Skulk",
   "descricao": "A river-dwelling shapeshifter who prefers an enchanting equine form in and out of the water.",
   "motivos": "Adopt an attractive or useful shape, drown and devour, entice unwary travelers",
   "dificuldade": 12,
   "limiares": "4/8",
   "hp": 3,
   "stress": 5,
   "atk": "-2",
   "ataque": "Hooves",
   "alcance": "Very Close",
   "dano": "1d8+2 phy",
   "experiencia": "Entanglement +3, Mind Reader +3",
   "features": [
    {
     "nome": "Captivating",
     "tipo": "Passive",
     "texto": "A PC must mark a Stress to move out of the Kelpie’s Melee range."
    },
    {
     "nome": "Heart’s Desire",
     "tipo": "Passive",
     "texto": "After the Kelpie interacts with or watches a creature for at least a hundred heartbeats, the Kelpie knows the physical form that creature would find most pleasing or alluring."
    },
    {
     "nome": "Shapeshifter",
     "tipo": "Action",
     "texto": "Mark a Stress to change the Kelpie’s physical form into any creature or object smaller than a wagon. A creature has disadvantage on rolls against the Kelpie while the Kelpie is in a form the creature finds pleasing or alluring."
    },
    {
     "nome": "Enchant",
     "tipo": "Action",
     "texto": "Spend a Fear to have the Kelpie beguile a PC within Close range. The PC must succeed on an Instinct Reaction Roll or become Enchanted until they take damage. While Enchanted, the PC perceives the Kelpie as a trusted friend or ally and will do what the Kelpie says unless it contradicts the PC’s most deeply held morals."
    }
   ]
  },
  {
   "nome": "Masque Muerte",
   "tipo": "Solo",
   "descricao": "The raging soul of a villainous masked wrestler.",
   "motivos": "Call out, embarrass, energize the audience, pin opponents to the ground",
   "dificuldade": 13,
   "limiares": "7/14",
   "hp": 8,
   "stress": 4,
   "atk": "+4",
   "ataque": "Open-Handed Strike",
   "alcance": "Melee",
   "dano": "1d12+2 mag",
   "experiencia": "Grappler +3, Showboat +3",
   "features": [
    {
     "nome": "Libre",
     "tipo": "Passive",
     "texto": "The Masque Muerte can’t be Restrained."
    },
    {
     "nome": "Heel Turn",
     "tipo": "Action",
     "texto": "Mark a Stress to make an attack against a PC within Close range. On a success, the target must mark a Stress and is temporarily Vulnerable as the Masque Muerte assaults them with a string of insulting taunts."
    },
    {
     "nome": "Spectral Suplex",
     "tipo": "Action",
     "texto": "Spend a Fear to have the Masque Muerte suplex a Restrained PC, dealing 1d10+6 magic damage to them."
    },
    {
     "nome": "Unmasking Death",
     "tipo": "Action",
     "texto": "Spend a Fear to have the Masque Muerte momentarily remove their mask, revealing their horrifying face underneath. Each PC within Close range must succeed on a Presence Reaction Roll or mark a Stress."
    },
    {
     "nome": "Tag Team",
     "tipo": "Reaction",
     "texto": "When the Masque Muerte deals damage to a PC, you can spend a Fear to have a spectral wrestler appear and Pin the target until they escape with a successful Strength Roll. While Pinned, the target is Restrained and takes an extra 1d12 magic damage from the Masque Muerte’s attacks."
    }
   ]
  },
  {
   "nome": "Mechanorb",
   "tipo": "Standard",
   "descricao": "A floating clockwork sphere that has telescoping limbs and comes from a realm of machines and metal.",
   "motivos": "Coordinate, (dis)assemble, move orthogonally, speak in binary",
   "dificuldade": 12,
   "limiares": "5/10",
   "hp": 4,
   "stress": 3,
   "atk": "+1",
   "ataque": "Needle",
   "alcance": "Melee",
   "dano": "1d10+1 phy",
   "experiencia": "Machines +2",
   "features": [
    {
     "nome": "Hive Mind",
     "tipo": "Passive",
     "texto": "The Mechanorb gains a +1 bonus to their Difficulty for each other Mechanorb within Close range."
    },
    {
     "nome": "Adaptive Tactics",
     "tipo": "Passive",
     "texto": "Pool. When the Mechanorb fails an attack roll, add a token to the Mechanorb Pool. All Mechanorbs in the scene gain a bonus to attack rolls equal to the number of tokens in the Mechanorb Pool. Clear all tokens when any Mechanorb takes Severe damage or is defeated."
    }
   ]
  },
  {
   "nome": "Merchant",
   "tipo": "Social",
   "descricao": "A finely dressed trader with a keen eye for financial gain.",
   "motivos": "Buy low and sell high, create demand, inflate prices, seek profit",
   "dificuldade": 12,
   "limiares": "4/8",
   "hp": 3,
   "stress": 3,
   "atk": "-4",
   "ataque": "Club",
   "alcance": "Melee",
   "dano": "1d4+1 phy",
   "experiencia": "Shrewd Negotiator +3",
   "features": [
    {
     "nome": "Preferential Treatment",
     "tipo": "Passive",
     "texto": "A PC who succeeds on a Presence Roll against the Merchant gains a discount on purchases. A PC who fails on a Presence Roll against the Merchant must pay more and has disadvantage on future Presence Rolls against the Merchant."
    },
    {
     "nome": "The Runaround",
     "tipo": "Passive",
     "texto": "When a PC rolls a 14 or lower on a Presence Roll made against the Merchant, they must mark a Stress."
    }
   ]
  },
  {
   "nome": "Minor Chaos Elemental",
   "tipo": "Solo",
   "descricao": "A coruscating mass of uncontrollable magic.",
   "motivos": "Confound, destabilize, transmogrify",
   "dificuldade": 14,
   "limiares": "7/14",
   "hp": 7,
   "stress": 3,
   "atk": "+3",
   "ataque": "Warp Blast",
   "alcance": "Close",
   "dano": "1d12+6 mag",
   "experiencia": "",
   "features": [
    {
     "nome": "Arcane Form",
     "tipo": "Passive",
     "texto": "The Elemental is resistant to magic damage."
    },
    {
     "nome": "Sickening Flux",
     "tipo": "Action",
     "texto": "Mark a HP to force all targets within Close range to mark a Stress and become Vulnerable until their next rest or they clear a HP."
    },
    {
     "nome": "Remake Reality",
     "tipo": "Action",
     "texto": "Spend a Fear to transform the area within Very Close range into a different biome. All targets within this area take 2d6+3 direct magic damage."
    },
    {
     "nome": "Magical Reflection",
     "tipo": "Reaction",
     "texto": "When the Elemental takes damage from an attack within Close range, deal an amount of damage to the attacker equal to half the damage they dealt."
    },
    {
     "nome": "Momentum",
     "tipo": "Reaction",
     "texto": "When the Elemental makes a successful attack against a PC, you gain a Fear."
    }
   ]
  },
  {
   "nome": "Minor Demon",
   "tipo": "Solo",
   "descricao": "A crimson-hued creature from the Circles Below, consumed by rage against all mortals.",
   "motivos": "Act erratically, corral targets, relish pain, torment",
   "dificuldade": 14,
   "limiares": "8/15",
   "hp": 8,
   "stress": 4,
   "atk": "+3",
   "ataque": "Claws",
   "alcance": "Melee",
   "dano": "1d8+6 phy",
   "experiencia": "",
   "features": [
    {
     "nome": "Relentless (2)",
     "tipo": "Passive",
     "texto": "The Demon can be spotlighted up to two times per GM turn. Spend Fear as usual to spotlight them."
    },
    {
     "nome": "All Must Fall",
     "tipo": "Passive",
     "texto": "When a PC rolls a failure with Fear while within Close range of the Demon, they lose a Hope."
    },
    {
     "nome": "Hellfire",
     "tipo": "Action",
     "texto": "Spend a Fear to rain down hellfire within Far range. All targets within the area must make an Agility Reaction Roll. Targets who fail take 1d20+3 magic damage. Targets who succeed take half damage."
    },
    {
     "nome": "Reaper",
     "tipo": "Reaction",
     "texto": "Before rolling damage for the Demon’s attack, you can mark a Stress to gain a bonus to the damage roll equal to the Demon’s current number of marked HP."
    },
    {
     "nome": "Momentum",
     "tipo": "Reaction",
     "texto": "When the Demon makes a successful attack against a PC, you gain a Fear."
    }
   ]
  },
  {
   "nome": "Minor Fire Elemental",
   "tipo": "Solo",
   "descricao": "A living flame the size of a large bonfire.",
   "motivos": "Encircle enemies, grow in size, intimidate, start fires",
   "dificuldade": 13,
   "limiares": "7/15",
   "hp": 9,
   "stress": 3,
   "atk": "+3",
   "ataque": "Elemental Blast",
   "alcance": "Far",
   "dano": "1d10+4 mag",
   "experiencia": "",
   "features": [
    {
     "nome": "Relentless (2)",
     "tipo": "Passive",
     "texto": "The Elemental can be spotlighted up to two times per GM turn. Spend Fear as usual to spotlight them."
    },
    {
     "nome": "Scorched Earth",
     "tipo": "Action",
     "texto": "Mark a Stress to choose a point within Far range. The ground within Very Close range of that point immediately bursts into flames. All creatures within this area must make an Agility Reaction Roll. Targets who fail take 2d8 magic damage from the flames. Targets who succeed take half damage."
    },
    {
     "nome": "Explosion",
     "tipo": "Action",
     "texto": "Spend a Fear to erupt in a fiery explosion. Make an attack against all targets within Close range. Targets the Elemental succeeds against take 1d8 magic damage and are knocked back to Far range."
    },
    {
     "nome": "Consume Kindling",
     "tipo": "Reaction",
     "texto": "Three times per scene, when the Elemental moves onto objects that are highly flammable, consume them to clear a HP or a Stress."
    },
    {
     "nome": "Momentum",
     "tipo": "Reaction",
     "texto": "When the Elemental makes a successful attack against a PC, you gain a Fear."
    }
   ]
  },
  {
   "nome": "Minor Treant",
   "tipo": "Minion",
   "descricao": "An ambulatory sapling rising up to defend their forest.",
   "motivos": "Crush, overwhelm, protect",
   "dificuldade": 10,
   "limiares": "None",
   "hp": 1,
   "stress": 1,
   "atk": "-2",
   "ataque": "Clawed Branch",
   "alcance": "Melee",
   "dano": "4 phy",
   "experiencia": "",
   "features": [
    {
     "nome": "Minion (5)",
     "tipo": "Passive",
     "texto": "The Treant is defeated when they take any damage. For every 5 damage a PC deals to the Treant, defeat an additional Minion within range the attack would succeed against."
    },
    {
     "nome": "Group Attack",
     "tipo": "Action",
     "texto": "Spend a Fear to choose a target and spotlight all Minor Treants within Close range of them. Those Minions move into Melee range of the target and make one shared attack roll. On a success, they deal 4 physical damage each. Combine this damage."
    }
   ]
  },
  {
   "nome": "Mountain Troll",
   "tipo": "Solo",
   "descricao": "A hideous giant born out of a massive rock. They wear purloined armor and a belt of severed heads or skulls.",
   "motivos": "Ambush, bellow, hurl large boulders, smash, stomp",
   "dificuldade": 14,
   "limiares": "8/15",
   "hp": 8,
   "stress": 3,
   "atk": "+2",
   "ataque": "Skull Flail",
   "alcance": "Very Close",
   "dano": "1d8+1 phy",
   "experiencia": "Mountains +4",
   "features": [
    {
     "nome": "Relentless (3)",
     "tipo": "Passive",
     "texto": "The Troll can be spotlighted up to three times per GM turn. Spend Fear as usual to spotlight them."
    },
    {
     "nome": "Stolen Armor",
     "tipo": "Passive",
     "texto": "Countdown. When combat begins, activate a countdown with a value equal to the number of PCs. When the Troll takes damage, reduce the severity by one threshold, then tick down the countdown. When it triggers, the Troll evolves (see “Enraged Mountain Troll”)."
    },
    {
     "nome": "Flail Swipe",
     "tipo": "Action",
     "texto": "Mark a Stress to make an attack against all targets in front of the Troll within Very Close range. Targets the Troll succeeds against take 2d8+2 physical damage. Enraged Mountain Troll - Evolution: The Troll loses their “Stolen Armor” and “Flail Swipe” features, then gains a +1 bonus to their Difficulty. Additionally, they gain the “Double Swipe” feature and replace “Skull Flail” with the following standard attack: Claw Swipe: Very Close | 1d10+3 phy"
    },
    {
     "nome": "Double Swipe",
     "tipo": "Action",
     "texto": "Spend a Fear to move up to Close range and make two standard attacks against a target within Melee range. If both attacks succeed, combine the damage, and the target loses a Hope."
    }
   ]
  },
  {
   "nome": "Octopus",
   "tipo": "Skulk",
   "descricao": "An aquatic, soft-bodied mollusk that has eight sucker-bearing arms and a hard, beaklike jaw.",
   "motivos": "Crawl along the ocean floor, eat fish, squirt ink to escape",
   "dificuldade": 12,
   "limiares": "3/None",
   "hp": 2,
   "stress": 3,
   "atk": "-1",
   "ataque": "Beak",
   "alcance": "Melee",
   "dano": "1d6 phy",
   "experiencia": "Dexterity +3, Water +3",
   "features": [
    {
     "nome": "Grapple",
     "tipo": "Action",
     "texto": "Make an attack roll against a target within Close range. On a success, the target becomes Restrained and Vulnerable until they escape with a successful Strength Roll."
    },
    {
     "nome": "Squirt Ink",
     "tipo": "Action",
     "texto": "Mark a Stress to have the Octopus squirt ink. On land, the ink covers the ground within Very Close range. Each creature who moves through that area must succeed on an Agility Reaction Roll or slip and fall, becoming Vulnerable until they exit the area. If this feature is used while the Octopus is underwater, it instead creates a cloud of darkness that fills an area within Very Close range and blocks line of sight."
    }
   ]
  },
  {
   "nome": "Panther",
   "tipo": "Skulk",
   "descricao": "A large feline predator that stalks its prey from the shadows.",
   "motivos": "Climb trees, pounce, stalk",
   "dificuldade": 14,
   "limiares": "5/10",
   "hp": 4,
   "stress": 3,
   "atk": "+2",
   "ataque": "Teeth and Claws",
   "alcance": "Melee",
   "dano": "1d8+1 phy",
   "experiencia": "Keen Senses +3, Slink +3",
   "features": [
    {
     "nome": "Shadow Stalker",
     "tipo": "Passive",
     "texto": "While Hidden, the Panther gains a +2 bonus to its attack rolls."
    },
    {
     "nome": "Pouncing Strike",
     "tipo": "Action",
     "texto": "Mark a Stress to have the Panther leap into Melee range of a target within Far range and make an attack against them. On a success, deal 1d12+2 physical damage."
    }
   ]
  },
  {
   "nome": "Patchwork Zombie Hulk",
   "tipo": "Solo",
   "descricao": "A towering gestalt of corpses moving as one, with torso-sized limbs and fists as large as a grown halfling.",
   "motivos": "Absorb corpses, flail, hunger, terrify",
   "dificuldade": 13,
   "limiares": "8/15",
   "hp": 10,
   "stress": 3,
   "atk": "+4",
   "ataque": "Too Many Arms",
   "alcance": "Very Close",
   "dano": "1d20 phy",
   "experiencia": "Intimidation +2, Tear Things Apart +2",
   "features": [
    {
     "nome": "Destructible",
     "tipo": "Passive",
     "texto": "When the Zombie takes Major or greater damage, they mark an additional HP."
    },
    {
     "nome": "Flailing Limbs",
     "tipo": "Passive",
     "texto": "When the Zombie makes a standard attack, they can attack all targets within Very Close range."
    },
    {
     "nome": "Another for the Pile",
     "tipo": "Action",
     "texto": "When the Zombie is within Very Close range of a corpse, they can incorporate it into themselves, clearing a HP and a Stress."
    },
    {
     "nome": "Tormented Screams",
     "tipo": "Action",
     "texto": "Mark a Stress to cause all PCs within Far range to make a Presence Reaction Roll (13). Targets who fail lose a Hope and you gain a Fear for each. Targets who succeed must mark a Stress."
    }
   ]
  },
  {
   "nome": "Petty Noble",
   "tipo": "Social",
   "descricao": "A richly dressed and adorned aristocrat brimming with hubris.",
   "motivos": "Abuse power, gather resources, mobilize minions",
   "dificuldade": 14,
   "limiares": "6/10",
   "hp": 3,
   "stress": 5,
   "atk": "-3",
   "ataque": "Rapier",
   "alcance": "Melee",
   "dano": "1d6+1 phy",
   "experiencia": "Aristocrat +3",
   "features": [
    {
     "nome": "My Land, My Rules",
     "tipo": "Passive",
     "texto": "All social actions made against the Noble on their land have disadvantage."
    },
    {
     "nome": "Guards, Seize Them!",
     "tipo": "Action",
     "texto": "Once per scene, mark a Stress to summon 1d4 Bladed Guards, who appear at Far range to enforce the Noble’s will."
    },
    {
     "nome": "Exile",
     "tipo": "Action",
     "texto": "Spend a Fear and target a PC. The Noble proclaims that the target and their allies are exiled from the noble’s territory. While exiled, the target and their allies have disadvantage during social situations within the Noble’s domain."
    }
   ]
  },
  {
   "nome": "Phantom",
   "tipo": "Standard",
   "descricao": "The echo of a lost soul in the form of an ectoplasmic shadow.",
   "motivos": "Create cold spots, swoop through the air, whisper dark tidings",
   "dificuldade": 11,
   "limiares": "5/None",
   "hp": 2,
   "stress": 1,
   "atk": "-1",
   "ataque": "Chill Touch",
   "alcance": "Melee",
   "dano": "1d6+2 mag",
   "experiencia": "Spooky +3",
   "features": [
    {
     "nome": "Incorporeal",
     "tipo": "Passive",
     "texto": "The Phantom has resistance to physical damage and can move through solid objects."
    },
    {
     "nome": "Fear Aura",
     "tipo": "Passive",
     "texto": "A PC who takes the spotlight within Very Close range of the Phantom must succeed on a Presence Reaction Roll (10) or mark a Stress."
    },
    {
     "nome": "Lingering Haunt",
     "tipo": "Reaction",
     "texto": "Countdown (1d6). When the Phantom is defeated, you can spend a Fear to activate the countdown. It ticks down when a PC rolls with Fear. When it triggers, clear the Phantom’s HP and immediately spotlight them."
    }
   ]
  },
  {
   "nome": "Pirate Captain",
   "tipo": "Leader",
   "descricao": "A charismatic sea dog with an impressive hat, eager to raid and plunder.",
   "motivos": "Command, make ’em walk the plank, plunder, raid",
   "dificuldade": 14,
   "limiares": "7/14",
   "hp": 7,
   "stress": 5,
   "atk": "+4",
   "ataque": "Cutlass",
   "alcance": "Melee",
   "dano": "1d12+2 phy",
   "experiencia": "Commander +2, Sailor +3",
   "features": [
    {
     "nome": "Swashbuckler",
     "tipo": "Passive",
     "texto": "When the Captain marks 2 or fewer HP from an attack within Melee range, the attacker must mark a Stress."
    },
    {
     "nome": "Reinforcements",
     "tipo": "Action",
     "texto": "Once per scene, mark a Stress to summon a Pirate Raiders Horde, which appears at Far range."
    },
    {
     "nome": "No Quarter",
     "tipo": "Action",
     "texto": "Spend a Fear to choose a target who has three or more Pirates within Melee range of them. The Captain leads the Pirates in hurling threats and promises of a watery grave. The target must make a Presence Reaction Roll. On a failure, the target marks 1d4+1 Stress. On a success, they must mark a Stress."
    },
    {
     "nome": "Momentum",
     "tipo": "Reaction",
     "texto": "When the Captain makes a successful attack against a PC, you gain a Fear."
    }
   ]
  },
  {
   "nome": "Pirate Raiders",
   "tipo": "Horde",
   "descricao": "Seafaring scoundrels moving in a ravaging pack.",
   "motivos": "Gang up, plunder, raid",
   "dificuldade": 12,
   "limiares": "5/11",
   "hp": 4,
   "stress": 3,
   "atk": "+1",
   "ataque": "Cutlass",
   "alcance": "Melee",
   "dano": "1d8+2 phy",
   "experiencia": "Sailor +3",
   "features": [
    {
     "nome": "Horde (1d4+1)",
     "tipo": "Passive",
     "texto": "When the Raiders have marked half or more of their HP, their standard attack deals 1d4+1 physical damage instead."
    },
    {
     "nome": "Swashbuckler",
     "tipo": "Passive",
     "texto": "When the Raiders mark 2 or fewer HP from an attack within Melee range, the attacker must mark a Stress."
    }
   ],
   "porHP": 3
  },
  {
   "nome": "Pirate Tough",
   "tipo": "Bruiser",
   "descricao": "A thickly muscled and tattooed pirate with melon-sized fists.",
   "motivos": "Plunder, raid, smash, terrorize",
   "dificuldade": 13,
   "limiares": "8/15",
   "hp": 5,
   "stress": 3,
   "atk": "+1",
   "ataque": "Massive Fists",
   "alcance": "Melee",
   "dano": "2d6 phy",
   "experiencia": "Sailor +2",
   "features": [
    {
     "nome": "Swashbuckler",
     "tipo": "Passive",
     "texto": "When the Tough marks 2 or fewer HP from an attack within Melee range, the attacker must mark a Stress."
    },
    {
     "nome": "Clear the Decks",
     "tipo": "Action",
     "texto": "Make an attack against a target within Very Close range. On a success, mark a Stress to move into Melee range of the target, dealing 3d4 physical damage and knocking the target back to Close range."
    }
   ]
  },
  {
   "nome": "Poltergeist",
   "tipo": "Ranged",
   "descricao": "A baleful, translucent spirit that possesses inanimate objects.",
   "motivos": "Flicker candles, rattle chains, shake windows, throw people around the room",
   "dificuldade": 9,
   "limiares": "4/None",
   "hp": 2,
   "stress": 2,
   "atk": "-1",
   "ataque": "Thrown Object",
   "alcance": "Far",
   "dano": "1d6+3 phy",
   "experiencia": "Spooky +3",
   "features": [
    {
     "nome": "Specter",
     "tipo": "Passive",
     "texto": "The Poltergeist has resistance to physical damage. Mark a Stress to move up to Close range through solid objects."
    },
    {
     "nome": "Possessor",
     "tipo": "Action",
     "texto": "Mark a Stress to have the Poltergeist inhabit a nonmagical object that is entirely within Close range, infusing the object with a ghostly glow. The next time the Poltergeist would take damage, the object is destroyed instead, and the Poltergeist is expelled from it."
    },
    {
     "nome": "Ghost Storm",
     "tipo": "Action",
     "texto": "Spend a Fear to have the Poltergeist pull all unequipped nonmagical objects within Very Close range into a violent vortex. Each target in that area must make an Agility Reaction Roll. Targets who fail take 1d12+2 physical damage. Targets who succeed take half damage."
    }
   ]
  },
  {
   "nome": "Rabble Mawb",
   "tipo": "Horde",
   "descricao": "These cat-sized balls of hair, limbs, and teeth travel in a “mawb” of a dozen.",
   "motivos": "Chitter and chew, clump together, roll around",
   "dificuldade": 8,
   "limiares": "4/8",
   "hp": 4,
   "stress": 2,
   "atk": "-2",
   "ataque": "Chomp",
   "alcance": "Melee",
   "dano": "1d6+3 phy",
   "experiencia": "Underground +2",
   "features": [
    {
     "nome": "Horde (1d4+1)",
     "tipo": "Passive",
     "texto": "When the Rabble Mawb has marked half or more of its HP, its standard attack deals 1d4+1 physical damage instead."
    },
    {
     "nome": "Come Back Worse",
     "tipo": "Reaction",
     "texto": "When the Rabble Mawb is defeated, you can spend a Fear to bring it back to life, clearing all HP and Stress. The Rabble Mawb gains a bonus to all rolls equal to the number of times this feature has been used by this Rabble Mawb."
    }
   ],
   "porHP": 3
  },
  {
   "nome": "Red Ooze",
   "tipo": "Skulk",
   "descricao": "A moving mound of translucent flaming red slime.",
   "motivos": "Camouflage, consume and multiply, ignite, start fires",
   "dificuldade": 10,
   "limiares": "6/11",
   "hp": 5,
   "stress": 3,
   "atk": "+1",
   "ataque": "Ooze Appendage",
   "alcance": "Melee",
   "dano": "1d8+3 mag",
   "experiencia": "Camouflage +3",
   "features": [
    {
     "nome": "Creeping Fire",
     "tipo": "Passive",
     "texto": "The Ooze can only move within Very Close range as their normal movement. They light any flammable object they touch on fire."
    },
    {
     "nome": "Ignite",
     "tipo": "Action",
     "texto": "Make an attack against a target within Very Close range. On a success, the target takes 1d8 magic damage and is Ignited until they’re extinguished with a successful Finesse Roll (14). While Ignited, the target takes 1d4 magic damage when they make an action roll."
    },
    {
     "nome": "Split",
     "tipo": "Reaction",
     "texto": "When the Ooze has 3 or more HP marked, you can spend a Fear to split them into two Tiny Red Oozes (with no marked HP or Stress). Immediately spotlight both of them."
    }
   ]
  },
  {
   "nome": "Redcap Biters",
   "tipo": "Horde",
   "descricao": "A troop of fist-sized fey creatures who have needle-sharp teeth and conical red caps sealed on their heads with candle wax.",
   "motivos": "Bring ’em down, celebrate tiny victories, giggle and chitter, scamper between the walls",
   "dificuldade": 10,
   "limiares": "6/11",
   "hp": 5,
   "stress": 3,
   "atk": "-1",
   "ataque": "Gnash",
   "alcance": "Melee",
   "dano": "1d8+4 phy",
   "experiencia": "Nooks and Crannies +3",
   "features": [
    {
     "nome": "Horde (1d4+2)",
     "tipo": "Passive",
     "texto": "When the Biters have marked half or more of their HP, their standard attack deals 1d4+2 physical damage instead."
    },
    {
     "nome": "Ankle Weights",
     "tipo": "Passive",
     "texto": "A PC must mark a Stress to move out of the Biters’ Melee range."
    }
   ],
   "porHP": 3
  },
  {
   "nome": "Redcap Breaker",
   "tipo": "Bruiser",
   "descricao": "A large, brutish fey creature who has a conical red cap sealed on their head with candle wax.",
   "motivos": "Beat chest and bellow, ragdoll puny enemies, rush forward recklessly",
   "dificuldade": 13,
   "limiares": "8/15",
   "hp": 6,
   "stress": 3,
   "atk": "+1",
   "ataque": "Wooden Mallet",
   "alcance": "Melee",
   "dano": "1d12+2 phy",
   "experiencia": "Bones +2",
   "features": [
    {
     "nome": "Backbreaker",
     "tipo": "Action",
     "texto": "Mark a Stress to make an attack against a target within Melee range. On a success, deal 3d4+10 physical damage. A target who marks HP from this attack is Restrained until they clear a HP."
    },
    {
     "nome": "Kneecapper",
     "tipo": "Reaction",
     "texto": "When the Breaker makes a successful standard attack, you can spend a Fear to make the target temporarily Vulnerable."
    }
   ]
  },
  {
   "nome": "Redcap Butcher",
   "tipo": "Standard",
   "descricao": "A halfling-sized fey creature who hacks their victims apart with a variety of cutting implements. They wear a conical red hat sealed on their head with candle wax.",
   "motivos": "Grin disconcertingly, hack and slash, scramble",
   "dificuldade": 12,
   "limiares": "5/10",
   "hp": 4,
   "stress": 3,
   "atk": "+1",
   "ataque": "Meat Cleaver",
   "alcance": "Melee",
   "dano": "1d8+1 phy",
   "experiencia": "Scurry +2",
   "features": [
    {
     "nome": "Chop Happy",
     "tipo": "Action",
     "texto": "Mark a Stress to make a standard attack against up to three targets. For each target who marks HP, you gain a Fear."
    },
    {
     "nome": "Knife Thrower",
     "tipo": "Action",
     "texto": "Mark a Stress to make a standard attack against a target within Far range. If the Butcher is Hidden, they make the attack with advantage."
    }
   ]
  },
  {
   "nome": "Redcap Candlemaker",
   "tipo": "Leader",
   "descricao": "A pale, gaunt cult leader wearing a conical red cap sealed on their head with candle wax. They wield a long rod with a candle atop it made from a hanged criminal’s hand.",
   "motivos": "Cast long shadows, keep out of the fray, show them the light",
   "dificuldade": 13,
   "limiares": "7/13",
   "hp": 6,
   "stress": 3,
   "atk": "+3",
   "ataque": "Burning Candlestick",
   "alcance": "Very Close",
   "dano": "1d10+2 mag",
   "experiencia": "Vigilance +3",
   "features": [
    {
     "nome": "Hand of Glory",
     "tipo": "Passive",
     "texto": "When the Candlemaker appears, place 5 tokens on this stat block. Remove a token whenever the Candlemaker marks a HP. While this stat block has 1 or more tokens on it, the Candlemaker is Hidden."
    },
    {
     "nome": "Torchbearer",
     "tipo": "Passive",
     "texto": "The light of the Candlemaker’s Hand of Glory inspires bloodlust in their allies. While this stat block has 1 or more tokens on it, each Redcap adversary within Close range gains a +1 bonus to their damage rolls."
    },
    {
     "nome": "Dance in the Flames",
     "tipo": "Action",
     "texto": "Spend a token from this stat block. The Candlemaker conjures a ball of fire on a group of PCs within Far range. Each target must make an Agility Reaction Roll. Targets who fail take 2d10 magic damage. Targets who succeed take half damage."
    }
   ]
  },
  {
   "nome": "Redcap Skinner",
   "tipo": "Minion",
   "descricao": "A cat-sized fey creature wielding a straight razor and wearing a conical red cap sealed on their head with candle wax.",
   "motivos": "Flense, giggle, scrape, slice",
   "dificuldade": 9,
   "limiares": "None",
   "hp": 1,
   "stress": 1,
   "atk": "-1",
   "ataque": "Razor",
   "alcance": "Melee",
   "dano": "2 phy",
   "experiencia": "Leatherwork +3",
   "features": [
    {
     "nome": "Minion (4)",
     "tipo": "Passive",
     "texto": "The Skinner is defeated when they take any damage. For every 4 damage a PC deals to the Skinner, the PC defeats an additional Minion within range the attack would succeed against."
    },
    {
     "nome": "Shallow Cuts",
     "tipo": "Passive",
     "texto": "When a PC fails a roll, they take 1 physical damage for each Skinner within Melee range of them. Combine this damage."
    },
    {
     "nome": "Group Attack",
     "tipo": "Action",
     "texto": "Spend a Fear to choose a target and spotlight all Redcap Skinners within Close range of them. Those Minions move into Melee range of the target and make one shared attack roll. On a success, they deal 2 physical damage each. Combine this damage."
    }
   ]
  },
  {
   "nome": "Rotted Zombie",
   "tipo": "Minion",
   "descricao": "A decaying corpse ambling toward their prey.",
   "motivos": "Eat flesh, hunger, maul, surround",
   "dificuldade": 8,
   "limiares": "None",
   "hp": 1,
   "stress": 1,
   "atk": "-3",
   "ataque": "Bite",
   "alcance": "Melee",
   "dano": "2 phy",
   "experiencia": "",
   "features": [
    {
     "nome": "Minion (3)",
     "tipo": "Passive",
     "texto": "The Zombie is defeated when they take any damage. For every 3 damage a PC deals to the Zombie, defeat an additional Minion within range the attack would succeed against."
    },
    {
     "nome": "Group Attack",
     "tipo": "Action",
     "texto": "Spend a Fear to choose a target and spotlight all Rotted Zombies within Close range of them. Those Minions move into Melee range of the target and make one shared attack roll. On a success, they deal 2 physical damage each. Combine this damage."
    }
   ]
  },
  {
   "nome": "Rugaru",
   "tipo": "Solo",
   "descricao": "A wolf-headed humanoid cursed by the gods to prowl the swamps in search of blood.",
   "motivos": "Blaspheme, go for the throat, stalk, terrorize",
   "dificuldade": 14,
   "limiares": "7/14",
   "hp": 8,
   "stress": 4,
   "atk": "+4",
   "ataque": "Snapping Jaws",
   "alcance": "Melee",
   "dano": "2d8+4 phy",
   "experiencia": "Swamps +3",
   "features": [
    {
     "nome": "Relentless (3)",
     "tipo": "Passive",
     "texto": "The Rugaru can be spotlighted up to three times per GM turn. Spend Fear as usual to spotlight them."
    },
    {
     "nome": "Child of Night",
     "tipo": "Passive",
     "texto": "While in moonlight, the Rugaru gains a +2 bonus to their Difficulty."
    },
    {
     "nome": "Bloodthirsty",
     "tipo": "Passive",
     "texto": "When a PC marks HP from the Rugaru’s standard attack, add a token to this stat block. The Rugaru gains a bonus to attack rolls equal to the number of tokens on this stat block. Clear all tokens when the Rugaru takes Severe damage."
    },
    {
     "nome": "Howl at the Moon",
     "tipo": "Action",
     "texto": "Mark a Stress to force each PC within Far range to make a Presence Reaction Roll (15). Targets who fail lose a Hope. Gain a Fear for each Hope lost. If a PC has no Hope, they must mark a Stress and become Vulnerable until they roll with Hope."
    },
    {
     "nome": "Flesh Ripper",
     "tipo": "Action",
     "texto": "Mark a Stress to make an attack against a target within Melee range. On a success, deal 1d12+2 direct physical damage."
    }
   ]
  },
  {
   "nome": "Sawtoothed Gillbeast",
   "tipo": "Standard",
   "descricao": "A stocky fish creature that has rows of razor-sharp teeth.",
   "motivos": "Clamber ashore, hit and run, peek above the waterline",
   "dificuldade": 12,
   "limiares": "5/10",
   "hp": 4,
   "stress": 2,
   "atk": "+1",
   "ataque": "Waterlogged Weaponry",
   "alcance": "Close",
   "dano": "1d8+1 phy",
   "experiencia": "Aquatic +2",
   "features": [
    {
     "nome": "Ka-Chomp",
     "tipo": "Action",
     "texto": "Mark a Stress to attack a target within Melee range. On a success, the target takes 1d12 physical damage and must mark an Armor Slot without gaining its benefit (they can still use armor to reduce the damage)."
    },
    {
     "nome": "Feeding Frenzy",
     "tipo": "Reaction",
     "texto": "When a creature marks HP, you can spend a Fear to spotlight all Sawtoothed Gillbeasts within Very Close range of them. Those Gillbeasts move into Melee range of the creature and each make a standard attack against them. If any attacks succeed, combine their damage."
    },
    {
     "nome": "Scaly",
     "tipo": "Reaction",
     "texto": "When the Gillbeast would mark any number of HP, roll a d6. On a result of 6, you can mark a Stress instead."
    }
   ]
  },
  {
   "nome": "Sellsword",
   "tipo": "Minion",
   "descricao": "An armed mercenary testing their luck.",
   "motivos": "Charge, lacerate, overwhelm, profit",
   "dificuldade": 10,
   "limiares": "None",
   "hp": 1,
   "stress": 1,
   "atk": "+3",
   "ataque": "Longsword",
   "alcance": "Melee",
   "dano": "3 phy",
   "experiencia": "",
   "features": [
    {
     "nome": "Minion (4)",
     "tipo": "Passive",
     "texto": "The Sellsword is defeated when they take any damage. For every 4 damage a PC deals to the Sellsword, defeat an additional Minion within range the attack would succeed against."
    },
    {
     "nome": "Group Attack",
     "tipo": "Action",
     "texto": "Spend a Fear to choose a target and spotlight all Sellswords within Close range of them. Those Minions move into Melee range of the target and make one shared attack roll. On a success, they deal 3 physical damage each. Combine this damage."
    }
   ]
  },
  {
   "nome": "Shambling Zombie",
   "tipo": "Standard",
   "descricao": "An animated corpse that moves shakily, driven only by hunger.",
   "motivos": "Devour, hungry, mob enemy, shred flesh",
   "dificuldade": 10,
   "limiares": "4/6",
   "hp": 4,
   "stress": 1,
   "atk": "+0",
   "ataque": "Bite",
   "alcance": "Melee",
   "dano": "1d6+1 phy",
   "experiencia": "",
   "features": [
    {
     "nome": "Too Many to Handle",
     "tipo": "Passive",
     "texto": "When the Zombie is within Melee range of a creature and at least one other Zombie is within Close range, all attacks against that creature have advantage."
    },
    {
     "nome": "Horrifying",
     "tipo": "Passive",
     "texto": "Targets who mark HP from the Zombie’s attacks must also mark a Stress."
    }
   ]
  },
  {
   "nome": "Skeleton Archer",
   "tipo": "Ranged",
   "descricao": "A fragile skeleton with a shortbow and arrows.",
   "motivos": "Perforate distracted targets, play dead, steal skin",
   "dificuldade": 9,
   "limiares": "4/7",
   "hp": 3,
   "stress": 2,
   "atk": "+2",
   "ataque": "Shortbow",
   "alcance": "Far",
   "dano": "1d8+1 phy",
   "experiencia": "",
   "features": [
    {
     "nome": "Opportunist",
     "tipo": "Passive",
     "texto": "When two or more adversaries are within Very Close range of a creature, all damage the Archer deals to that creature is doubled."
    },
    {
     "nome": "Deadly Shot",
     "tipo": "Action",
     "texto": "Make an attack against a Vulnerable target within Far range. On a success, mark a Stress to deal 3d4+8 physical damage."
    }
   ]
  },
  {
   "nome": "Skeleton Dredge",
   "tipo": "Minion",
   "descricao": "A clattering pile of bones.",
   "motivos": "Fall apart, overwhelm, play dead, steal skin",
   "dificuldade": 8,
   "limiares": "None",
   "hp": 1,
   "stress": 1,
   "atk": "-1",
   "ataque": "Bone Claws",
   "alcance": "Melee",
   "dano": "1 phy",
   "experiencia": "",
   "features": [
    {
     "nome": "Minion (4)",
     "tipo": "Passive",
     "texto": "The Dredge is defeated when they take any damage. For every 4 damage a PC deals to the Dredge, defeat an additional Minion within range the attack would succeed against."
    },
    {
     "nome": "Group Attack",
     "tipo": "Action",
     "texto": "Spend a Fear to choose a target and spotlight all Dredges within Close range of them. Those Minions move into Melee range of the target and make one shared attack roll. On a success, they deal 1 physical damage each. Combine this damage."
    }
   ]
  },
  {
   "nome": "Skeleton Knight",
   "tipo": "Bruiser",
   "descricao": "A large armored skeleton with a huge blade.",
   "motivos": "Cut down the living, steal skin, wreak havoc",
   "dificuldade": 13,
   "limiares": "7/13",
   "hp": 5,
   "stress": 2,
   "atk": "+2",
   "ataque": "Rusty Greatsword",
   "alcance": "Melee",
   "dano": "1d10+2 phy",
   "experiencia": "",
   "features": [
    {
     "nome": "Terrifying",
     "tipo": "Passive",
     "texto": "When the Knight makes a successful attack, all PCs within Close range lose a Hope and you gain a Fear."
    },
    {
     "nome": "Cut to the Bone",
     "tipo": "Action",
     "texto": "Mark a Stress to make an attack against all targets within Very Close range. Targets the Knight succeeds against take 1d8+2 physical damage and must mark a Stress."
    },
    {
     "nome": "Dig Two Graves",
     "tipo": "Reaction",
     "texto": "When the Knight is defeated, they make an attack against a target within Very Close range (prioritizing the creature who killed them). On a success, the target takes 1d4+8 physical damage and loses 1d4 Hope."
    }
   ]
  },
  {
   "nome": "Skeleton Warrior",
   "tipo": "Standard",
   "descricao": "A dirt-covered skeleton armed with a rusted blade.",
   "motivos": "Feign death, gang up, steal skin",
   "dificuldade": 10,
   "limiares": "4/8",
   "hp": 3,
   "stress": 2,
   "atk": "+0",
   "ataque": "Sword",
   "alcance": "Melee",
   "dano": "1d6+2 phy",
   "experiencia": "",
   "features": [
    {
     "nome": "Only Bones",
     "tipo": "Passive",
     "texto": "The Warrior is resistant to physical damage."
    },
    {
     "nome": "Won’t Stay Dead",
     "tipo": "Reaction",
     "texto": "When the Warrior is defeated, you can spotlight them and roll a d6. On a result of 6, if there are other adversaries on the battlefield, the Warrior re-forms with no marked HP."
    }
   ]
  },
  {
   "nome": "Soul-Shattered Mage",
   "tipo": "Solo",
   "descricao": "A spellcaster with a psyche broken by knowledge best left hidden.",
   "motivos": "Babble in an unknown language, laugh unsettlingly, wield power beyond control",
   "dificuldade": 12,
   "limiares": "8/15",
   "hp": 6,
   "stress": 5,
   "atk": "+2",
   "ataque": "Wormwood Staff",
   "alcance": "Far",
   "dano": "1d12 mag",
   "experiencia": "Forbidden Knowledge +2",
   "features": [
    {
     "nome": "Relentless (3)",
     "tipo": "Passive",
     "texto": "The Mage can be spotlighted up to three times per GM turn. Spend Fear as usual to spotlight them."
    },
    {
     "nome": "Broken Magic",
     "tipo": "Action",
     "texto": "Mark a Stress to roll a d6. The Mage uses the corresponding move: 1–2: Dimension Rift. Choose a target within Far range. The target teleports to a point you choose within Close range of their original position and takes 2d6 direct magic damage as their body and mind reassemble. 3–4: Time Dilation. Choose a group of PCs within Far range. Each target is Slowed until they roll with Hope. While Slowed, a target is Vulnerable and must mark a Stress when they move. 5–6: Discordant Visions. Make an attack against up to three targets within Close range. Targets the Mage succeeds against take 2d8 direct magic damage."
    },
    {
     "nome": "Feel My Pain",
     "tipo": "Reaction",
     "texto": "When the Mage marks HP, roll a number of d6s equal to the number of Stress the Mage has marked. The Mage deals direct magic damage equal to the total result to all PCs within Very Close range."
    }
   ]
  },
  {
   "nome": "Spellblade",
   "tipo": "Leader",
   "descricao": "A mercenary combining swordplay and magic to deadly effect.",
   "motivos": "Blast, command, endure",
   "dificuldade": 14,
   "limiares": "8/14",
   "hp": 6,
   "stress": 3,
   "atk": "+3",
   "ataque": "Empowered Longsword",
   "alcance": "Melee",
   "dano": "1d8+4 phy/mag",
   "experiencia": "Magical Knowledge +2",
   "features": [
    {
     "nome": "Arcane Steel",
     "tipo": "Passive",
     "texto": "Damage dealt by the Spellblade’s standard attack is considered both physical and magic."
    },
    {
     "nome": "Suppressing Blast",
     "tipo": "Action",
     "texto": "Mark a Stress and target a group within Far range. All targets must succeed on an Agility Reaction Roll or take 1d8+2 magic damage. You gain a Fear for each target who marked HP from this attack."
    },
    {
     "nome": "Move as a Unit",
     "tipo": "Action",
     "texto": "Spend 2 Fear to spotlight up to five allies within Far range."
    },
    {
     "nome": "Momentum",
     "tipo": "Reaction",
     "texto": "When the Spellblade makes a successful attack against a PC, you gain a Fear."
    }
   ]
  },
  {
   "nome": "Spellbound Armor",
   "tipo": "Bruiser",
   "descricao": "An empty suit of full plate armor that glows with a faint corona of ghostly light.",
   "motivos": "Clank noisily, move like clockwork, watch silently",
   "dificuldade": 10,
   "limiares": "9/17",
   "hp": 6,
   "stress": 0,
   "atk": "+0",
   "ataque": "Zweihänder",
   "alcance": "Very Close",
   "dano": "1d10+1 phy",
   "experiencia": "Guardian +2",
   "features": [
    {
     "nome": "Tireless",
     "tipo": "Passive",
     "texto": "The Armor can’t be forced to mark Stress. When an effect would cause it to mark Stress, the Armor ignores that part of the effect. Clatter & Recombobulate - Reaction: Once per scene when the Armor is defeated, you can spend a Fear to reactivate it. Clear 2 HP and immediately spotlight it."
    }
   ]
  },
  {
   "nome": "Swarm of Rats",
   "tipo": "Horde",
   "descricao": "A skittering mass of ordinary rodents moving as one like a ravenous wave.",
   "motivos": "Consume, obscure, swarm",
   "dificuldade": 10,
   "limiares": "6/10",
   "hp": 6,
   "stress": 2,
   "atk": "-3",
   "ataque": "Claws",
   "alcance": "Melee",
   "dano": "1d8+2 phy",
   "experiencia": "",
   "features": [
    {
     "nome": "Horde (1d4+1)",
     "tipo": "Passive",
     "texto": "When the Swarm has marked half or more of their HP, their standard attack deals 1d4+1 physical damage instead."
    },
    {
     "nome": "In Your Face",
     "tipo": "Passive",
     "texto": "All targets within Melee range have disadvantage on attacks against targets other than the Swarm."
    }
   ],
   "porHP": 10
  },
  {
   "nome": "Sylvan Soldier",
   "tipo": "Standard",
   "descricao": "A faerie warrior adorned in armor made of leaves and bark.",
   "motivos": "Ambush, hide, overwhelm, protect, trail",
   "dificuldade": 11,
   "limiares": "6/11",
   "hp": 4,
   "stress": 2,
   "atk": "+0",
   "ataque": "Scythe",
   "alcance": "Melee",
   "dano": "1d8+1 phy",
   "experiencia": "Tracker +2",
   "features": [
    {
     "nome": "Pack Tactics",
     "tipo": "Passive",
     "texto": "If the Soldier makes a standard attack and another Sylvan Soldier is within Melee range of the target, deal 1d8+5 physical damage instead of their standard damage."
    },
    {
     "nome": "Forest Control",
     "tipo": "Action",
     "texto": "Spend a Fear to pull down a tree within Close range. A creature hit by the tree must succeed on an Agility Reaction Roll (15) or take 1d10 physical damage."
    },
    {
     "nome": "Blend In",
     "tipo": "Reaction",
     "texto": "When the Soldier makes a successful attack, you can mark a Stress to become Hidden until the Soldier’s next attack or a PC succeeds on an Instinct Roll (14) to find them."
    }
   ]
  },
  {
   "nome": "Tangle Bramble",
   "tipo": "Minion",
   "descricao": "An animate, blood-drinking tumbleweed.",
   "motivos": "Combine, drain, entangle",
   "dificuldade": 11,
   "limiares": "None",
   "hp": 1,
   "stress": 1,
   "atk": "-1",
   "ataque": "Thorns",
   "alcance": "Melee",
   "dano": "2 phy",
   "experiencia": "",
   "features": [
    {
     "nome": "Minion (4)",
     "tipo": "Passive",
     "texto": "The Bramble is defeated when they take any damage. For every 4 damage a PC deals to the Tangle Bramble, defeat an additional Minion within range the attack would succeed against."
    },
    {
     "nome": "Group Attack",
     "tipo": "Action",
     "texto": "Spend a Fear to choose a target and spotlight all Tangle Brambles within Close range of them. Those Minions move into Melee range of the target and make one shared attack roll. On a success, they deal 2 physical damage each. Combine this damage."
    },
    {
     "nome": "Drain and Multiply",
     "tipo": "Reaction",
     "texto": "When an attack from the Bramble causes a target to mark HP and there are three or more Tangle Bramble Minions within Close range, you can combine the Minions into a Tangle Bramble Swarm Horde. The Horde’s HP is equal to the number of Minions combined."
    }
   ]
  },
  {
   "nome": "Tangle Bramble Swarm",
   "tipo": "Horde",
   "descricao": "A cluster of animate, blood-drinking tumbleweeds, each the size of a large gourd.",
   "motivos": "Digest, entangle, immobilize",
   "dificuldade": 12,
   "limiares": "6/11",
   "hp": 6,
   "stress": 3,
   "atk": "+0",
   "ataque": "Thorns",
   "alcance": "Melee",
   "dano": "1d6+3 phy",
   "experiencia": "Camouflage +2",
   "features": [
    {
     "nome": "Horde (1d4+2)",
     "tipo": "Passive",
     "texto": "When the Swarm has marked half or more of their HP, their standard attack deals 1d4+2 physical damage instead."
    },
    {
     "nome": "Crush",
     "tipo": "Action",
     "texto": "Mark a Stress to deal 2d6+8 direct physical damage to a target with 3 or more bramble tokens."
    },
    {
     "nome": "Encumber",
     "tipo": "Reaction",
     "texto": "When the Swarm succeeds on an attack, give the target a bramble token. If a target has any bramble tokens, they are Restrained. If a target has 3 or more bramble tokens, they are also Vulnerable. All bramble tokens can be removed by succeeding on a Finesse Roll (12 + the number of bramble tokens) or dealing Major or greater damage to the Swarm. If bramble tokens are removed from a target using a Finesse Roll, a number of Tangle Bramble Minions spawn within Melee range equal to the number of tokens removed."
    }
   ],
   "porHP": 3
  },
  {
   "nome": "Tiny Green Ooze",
   "tipo": "Skulk",
   "descricao": "A small moving mound of translucent green slime.",
   "motivos": "Camouflage, creep up",
   "dificuldade": 14,
   "limiares": "4/None",
   "hp": 2,
   "stress": 1,
   "atk": "-1",
   "ataque": "Ooze Appendage",
   "alcance": "Melee",
   "dano": "1d4+1 mag",
   "experiencia": "",
   "features": [
    {
     "nome": "Acidic Form",
     "tipo": "Passive",
     "texto": "When the Ooze makes a successful attack, the target must mark an Armor Slot without receiving its benefits (they can still use armor to reduce the damage). If they can’t mark an Armor Slot, they must mark an additional HP."
    }
   ]
  },
  {
   "nome": "Tiny Red Ooze",
   "tipo": "Skulk",
   "descricao": "A small moving mound of translucent flaming red slime",
   "motivos": "Blaze, camouflage",
   "dificuldade": 11,
   "limiares": "5/None",
   "hp": 2,
   "stress": 1,
   "atk": "-1",
   "ataque": "Ooze Appendage",
   "alcance": "Melee",
   "dano": "1d4+2 mag",
   "experiencia": "",
   "features": [
    {
     "nome": "Burning",
     "tipo": "Reaction",
     "texto": "When a creature within Melee range deals damage to the Ooze, they take 1d6 direct magic damage."
    }
   ]
  },
  {
   "nome": "Viper",
   "tipo": "Minion",
   "descricao": "A small serpent that envenomates its prey with hinged fangs.",
   "motivos": "Lie in wait, slither, strike",
   "dificuldade": 11,
   "limiares": "None",
   "hp": 1,
   "stress": 1,
   "atk": "+3",
   "ataque": "Bite",
   "alcance": "Melee",
   "dano": "1 phy",
   "experiencia": "Grounded +4",
   "features": [
    {
     "nome": "Minion (4)",
     "tipo": "Passive",
     "texto": "The Viper is defeated when it takes any damage. For every 4 damage a PC deals to the Viper, the PC defeats an additional Minion within range the attack would succeed against."
    },
    {
     "nome": "Venomous",
     "tipo": "Passive",
     "texto": "When the Viper makes a successful standard attack, the target becomes temporarily Envenomated. While Envenomated, the target must mark a Stress whenever they make an action roll."
    },
    {
     "nome": "Group Attack",
     "tipo": "Action",
     "texto": "Spend a Fear to choose a target and spotlight all Vipers within Close range of them. Those Minions move into Melee range of the target and make one shared attack roll. On a success, they deal 1 physical damage each. Combine this damage."
    }
   ]
  },
  {
   "nome": "Waxwork Creation",
   "tipo": "Solo",
   "descricao": "A ten-foot-tall, semisolid (and semisentient) candle wax construct.",
   "motivos": "Lumber menacingly, moan with the pain of unlife, smother",
   "dificuldade": 13,
   "limiares": "8/15",
   "hp": 10,
   "stress": 3,
   "atk": "+2",
   "ataque": "Fists",
   "alcance": "Very Close",
   "dano": "1d20 phy",
   "experiencia": "Giant-Sized +2",
   "features": [
    {
     "nome": "Relentless (2)",
     "tipo": "Passive",
     "texto": "The Creation can be spotlighted up to two times per GM turn. Spend Fear as usual to spotlight it."
    },
    {
     "nome": "No Vital Organs",
     "tipo": "Passive",
     "texto": "The Creation doesn’t take extra damage from attacks that critically succeed against it."
    },
    {
     "nome": "Wax Ball",
     "tipo": "Action",
     "texto": "Mark a Stress to have the Creation throw a ball of wax at a target within Far range. Make an attack against the target. On a success, the target takes 1d12+2 physical damage and becomes Restrained until they succeed on a Strength Roll (15)."
    },
    {
     "nome": "Splutch!",
     "tipo": "Reaction",
     "texto": "When a PC within Melee range of the Creation makes a weapon attack against it, roll a d6. On a 5 or higher, the attacker’s weapon gets stuck in the Creation and can be removed only with a successful Strength Roll (15)."
    },
    {
     "nome": "Smothering Grapple",
     "tipo": "Reaction",
     "texto": "When the Creation makes a successful standard attack against a target within Melee range, you can spend a Fear to Trap the target inside the Creation’s wax body. While Trapped, the target is Restrained and must mark a Stress and move with the Creation each time it’s spotlighted. A Trapped creature is freed when the Creation takes Major or greater damage."
    }
   ]
  },
  {
   "nome": "Weaponmaster",
   "tipo": "Bruiser",
   "descricao": "A master-at-arms wielding a sword twice their size.",
   "motivos": "Act first, aim for the weakest, intimidate",
   "dificuldade": 14,
   "limiares": "8/15",
   "hp": 6,
   "stress": 3,
   "atk": "+2",
   "ataque": "Claymore",
   "alcance": "Very Close",
   "dano": "1d12+2 phy",
   "experiencia": "",
   "features": [
    {
     "nome": "Goading Strike",
     "tipo": "Action",
     "texto": "Make a standard attack against a target. On a success, mark a Stress to Taunt the target until their next successful attack. The next time the Taunted target attacks, they have disadvantage against targets other than the Weaponmaster."
    },
    {
     "nome": "Adrenaline Burst",
     "tipo": "Action",
     "texto": "Once per scene, spend a Fear to clear 2 HP and 2 Stress."
    },
    {
     "nome": "Momentum",
     "tipo": "Reaction",
     "texto": "When the Weaponmaster makes a successful attack against a PC, you gain a Fear."
    }
   ]
  },
  {
   "nome": "Will-o’-the-Wisps",
   "tipo": "Horde",
   "descricao": "Lazily floating orbs of color-shifting werelight.",
   "motivos": "Dazzle and distract, disorient, lead astray",
   "dificuldade": 9,
   "limiares": "5/9",
   "hp": 4,
   "stress": 2,
   "atk": "-3",
   "ataque": "Flash",
   "alcance": "Close",
   "dano": "1d4+2 mag",
   "experiencia": "Darkness +3",
   "features": [
    {
     "nome": "Horde (1d4−1)",
     "tipo": "Passive",
     "texto": "When the Will-o’-the-Wisps have marked half or more of their HP, their standard attack deals 1d4−1 magic damage instead."
    },
    {
     "nome": "Kaleidoscopic",
     "tipo": "Passive",
     "texto": "The Will-o’-the-Wisps pulse and dance in hypnotic, color-changing patterns that entrance any creature who looks upon them. All targets within Very Close range of the Will-o’-the-Wisps are Vulnerable."
    },
    {
     "nome": "Fascinating",
     "tipo": "Action",
     "texto": "Spend a Fear to have the Will-o’-the-Wisps trace looping light trails through the air, leaving afterimages that beg to be deciphered. Each PC within Far range must succeed on an Instinct Reaction Roll (13) or mark a Stress and move up to Close range toward the Will-o’-the-Wisps."
    }
   ],
   "porHP": 8
  },
  {
   "nome": "Young Dryad",
   "tipo": "Leader",
   "descricao": "An imperious tree-person leading their forest’s defenses.",
   "motivos": "Command, nurture, prune the unwelcome",
   "dificuldade": 11,
   "limiares": "6/11",
   "hp": 6,
   "stress": 2,
   "atk": "+0",
   "ataque": "Scythe",
   "alcance": "Melee",
   "dano": "1d8+5 phy",
   "experiencia": "Leadership +3",
   "features": [
    {
     "nome": "Voice of the Forest",
     "tipo": "Action",
     "texto": "Mark a Stress to spotlight 1d4 allies within range of a target they can attack without moving. On a success, their attacks deal half damage."
    },
    {
     "nome": "Thorny Cage",
     "tipo": "Action",
     "texto": "Spend a Fear to form a cage around a target within Very Close range and Restrain them until they’re freed with a successful Strength Roll. When a creature makes an action roll against the cage, they must mark a Stress."
    },
    {
     "nome": "Momentum",
     "tipo": "Reaction",
     "texto": "When the Dryad makes a successful attack against a PC, you gain a Fear."
    }
   ]
  },
  {
   "nome": "Yufo",
   "tipo": "Social",
   "descricao": "A large, interdimensional jellyfishlike creature that floats in and out of the timestream.",
   "motivos": "Exchange information about possible timelines, feed on heightened emotions, watch from the shadows",
   "dificuldade": 14,
   "limiares": "6/10",
   "hp": 3,
   "stress": 5,
   "atk": "-3",
   "ataque": "Tentacle Lash",
   "alcance": "Very Close",
   "dano": "1d6+3 phy",
   "experiencia": "Secrets +3, Floating Oddity +3",
   "features": [
    {
     "nome": "Telepathic",
     "tipo": "Passive",
     "texto": "The Yufo can mentally communicate with creatures within Very Far range."
    },
    {
     "nome": "Psychic Strongbox",
     "tipo": "Passive",
     "texto": "The Yufo is immune to abilities and features that would affect or alter its thoughts or emotions."
    },
    {
     "nome": "Glitch Wave",
     "tipo": "Action",
     "texto": "Spend a Fear and choose up to three targets within Close range. Each target must succeed on a Instinct Reaction Roll or become desynced from reality and have disadvantage on Instinct Rolls until they use a downtime move to ground their psyches in the now."
    },
    {
     "nome": "Temporal Corrosion",
     "tipo": "Reaction",
     "texto": "When the Yufo succeeds on a standard attack, you can mark a Stress to have the Yufo excrete an entropic acid through its skin, giving the target a −2 penalty to their damage thresholds until they use a downtime move to repair their armor."
    }
   ]
  },
  {
   "nome": "Zombie Pack",
   "tipo": "Horde",
   "descricao": "A group of shambling corpses instinctively moving together.",
   "motivos": "Consume flesh, hunger, maul",
   "dificuldade": 8,
   "limiares": "6/12",
   "hp": 6,
   "stress": 3,
   "atk": "-1",
   "ataque": "Bite",
   "alcance": "Melee",
   "dano": "1d10+2 phy",
   "experiencia": "",
   "features": [
    {
     "nome": "Horde (1d4+2)",
     "tipo": "Passive",
     "texto": "When the Zombies have marked half or more of their HP, their standard attack deals 1d4+2 physical damage instead."
    },
    {
     "nome": "Overwhelm",
     "tipo": "Reaction",
     "texto": "When the Zombies mark HP from an attack within Melee range, you can mark a Stress to make a standard attack against the attacker."
    }
   ],
   "porHP": 2
  }
 ],
 "nomes": {
  "d100": [
   {
    "nome": "Adaulfo",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Aloito",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Ansur",
    "povo": "",
    "genero": "m",
    "livro": true
   },
   {
    "nome": "Arias",
    "povo": "",
    "genero": "m",
    "livro": true
   },
   {
    "nome": "Argimiro",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Astrulfo",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Baltário",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Bermudo",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Cresconho",
    "povo": "",
    "genero": "m",
    "livro": true
   },
   {
    "nome": "Diogo",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Ederónio",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Ermígio",
    "povo": "",
    "genero": "m",
    "livro": true
   },
   {
    "nome": "Fáfila",
    "povo": "",
    "genero": "m",
    "livro": true
   },
   {
    "nome": "Fernando",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Froila",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Gemondo",
    "povo": "",
    "genero": "m",
    "livro": true
   },
   {
    "nome": "Gondesindo",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Guterre",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Hermenegildo",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Leoderigo",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Lucídio",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Mendo",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Nuno",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Odório",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Osoredo",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Paio",
    "povo": "",
    "genero": "m",
    "livro": true
   },
   {
    "nome": "Pedro",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Randulfo",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Recaredo",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Rodrigo",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Sesnando",
    "povo": "",
    "genero": "m",
    "livro": true
   },
   {
    "nome": "Soeiro",
    "povo": "",
    "genero": "m",
    "livro": true
   },
   {
    "nome": "Tedon",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Teodemiro",
    "povo": "",
    "genero": "m",
    "livro": true
   },
   {
    "nome": "Trastamiro",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Trutesindo",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Velasco",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Vistremiro",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Viliulfo",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Afonso",
    "povo": "",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Adosinda",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Aragunte",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Astragunda",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Belida",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Cisila",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Elvira",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Ermesinda",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Eileuva",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Eugénia",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Froiliuba",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Gelvira",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Godina",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Goto",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Gontrode",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Guntina",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Ilduara",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Jimena",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Leodegúndia",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Loba",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Maior",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Mansuara",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Marina",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Onega",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Paterna",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Sarracina",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Sesnanda",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Teresa",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Toda",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Trudilde",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Urraca",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Velasquita",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Flora",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Justa",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Columba",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Aldara",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Egilo",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Faquilo",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Sancha",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Ermengarda",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Unisco",
    "povo": "",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Abdala",
    "povo": "moçárabe",
    "genero": "m",
    "livro": true
   },
   {
    "nome": "Zuleima",
    "povo": "moçárabe",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Halaf",
    "povo": "moçárabe",
    "genero": "m",
    "livro": true
   },
   {
    "nome": "Maryam",
    "povo": "moçárabe",
    "genero": "f",
    "livro": true
   },
   {
    "nome": "Isaac",
    "povo": "judeu",
    "genero": "m",
    "livro": true
   },
   {
    "nome": "Judá",
    "povo": "judeu",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Samuel",
    "povo": "judeu",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Ester",
    "povo": "judeu",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Abraão",
    "povo": "judeu",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Sara",
    "povo": "judeu",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Ahmed",
    "povo": "mouro",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Yusuf",
    "povo": "mouro",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Said",
    "povo": "mouro",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Abu Bakr",
    "povo": "mouro",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Fátima",
    "povo": "mouro",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Aixa",
    "povo": "mouro",
    "genero": "f",
    "livro": false
   },
   {
    "nome": "Ulf",
    "povo": "normando",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Thorstein",
    "povo": "normando",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Hrafn",
    "povo": "normando",
    "genero": "m",
    "livro": false
   },
   {
    "nome": "Sigrid",
    "povo": "normando",
    "genero": "f",
    "livro": false
   }
  ],
  "d12": [
   "Nunes",
   "Pais",
   "Soares",
   "Rodrigues",
   "Fernandes",
   "Peres",
   "Froilaz",
   "Ermiges",
   "Arias",
   "Bermudes",
   "Velasques",
   "Ansures"
  ],
  "d20": [
   "o Louro",
   "o Gago",
   "o Coxo",
   "o Torto",
   "o Velho",
   "o Moço",
   "Cabeça-de-Ferro",
   "Barba-Negra",
   "o Manso",
   "a Cantadeira",
   "o Calvo",
   "a Tecedeira",
   "a Brava",
   "o Ferreiro",
   "Boca-Doce",
   "Olho-Vivo",
   "o Galego",
   "Meia-Noite",
   "Pé-de-Vento",
   "Mão-Furada"
  ]
 }
};
