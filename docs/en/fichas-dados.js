// Dados do SRD 2.0 para a página de fichas. GERADO por _mapa/fichas_dados.py: não editar à mão.
// O que está entre "window.DADOS =" e o ";" final é JSON; os testes confirmam cada texto contra o SRD.
window.DADOS = {
 "fonte": "Daggerheart SRD 2.0 (DH_SRD_2_2026_08_25) e GUIA-PERSONAGEM.md do Ducado; o Blood Hunter e o domínio Blood vêm do playtest The Void (Darrington Press), com as regras por palavras nossas (não é SRD); gerado por _mapa/fichas_dados.py; textos do Ducado em inglês: site-jogadores/fonte/en/fichas-dados.json",
 "classes": [
  {
   "nome": "Assassin",
   "dominios": [
    "Blade",
    "Midnight"
   ],
   "evasion": 12,
   "hp": 5,
   "itens": "A list of names with several marked off or a rusted blade inscribed with an insignia",
   "hope": {
    "nome": "Deadly Determination",
    "texto": "Spend 3 Hope to clear 2 Stress."
   },
   "features": [
    {
     "nome": "Marked for Death",
     "texto": "On a successful weapon attack, you can mark a Stress to make the target Marked for Death. When you deal damage to a target you’ve Marked for Death, add a number of d4s equal to your tier to the damage roll. You can have only one adversary Marked for Death at a time. This condition lasts until you take a rest, the current adversary Marked for Death is defeated, or the GM spends a number of Fear equal to your tier to clear it."
    },
    {
     "nome": "Get In & Get Out",
     "texto": "Spend a Hope to ask the GM for a quick or inconspicuous way into or out of a place you can see. The next roll you make that acts on this information has advantage."
    }
   ],
   "subclasses": [
    {
     "nome": "Executioners Guild",
     "descricao": "Play the Executioners Guild if you want to strike down your targets with lethal precision.",
     "trait": "Agility",
     "foundation": [
      {
       "nome": "First Strike",
       "texto": "The first time in a scene you succeed on an attack, you deal double damage.",
       "limite": null,
       "tokens": null,
       "recarga": "cena"
      },
      {
       "nome": "Ambush",
       "texto": "Your “Marked for Death” feature uses d6s instead of d4s.",
       "limite": null,
       "tokens": null
      }
     ]
    },
    {
     "nome": "Poisoners Guild",
     "descricao": "Play the Poisoners Guild if you want to debilitate your targets with punishing afflictions.",
     "trait": "Knowledge",
     "foundation": [
      {
       "nome": "Toxic Concoctions",
       "texto": "Mark a Stress to place 1d4+1 tokens on this card. When you make a successful weapon attack, you can spend a token to afflict the target with a poison. You know these poisons:\n◦ Ghost Petal: The target becomes temporarily Vulnerable.\n◦ Grave Spore: The target must also mark a Stress.\n◦ Leech Weed: You deal an extra 1d6 damage on this attack.\nWhen you take a long rest, clear all unspent tokens.",
       "limite": null,
       "tokens": "longo"
      }
     ]
    }
   ],
   "perguntas": [
    "You once killed someone you were close to. What happened, and how did it change you?",
    "What organization trained you in the art of killing, and how did you become a member?",
    "Throughout your career, one target has eluded you. Who are they, and how have they slipped through your fingers?"
   ],
   "ligacoes": [
    "I’ve killed someone for you. Who were they?",
    "How did you save me when I was on the brink of death? What have I promised you as repayment?",
    "What secret about myself did I tell you, and how did it change your view of me?"
   ],
   "ducado": "Killer for hire or former hangman; the Poisoners are apothecaries"
  },
  {
   "nome": "Bard",
   "dominios": [
    "Grace",
    "Codex"
   ],
   "evasion": 10,
   "hp": 5,
   "itens": "A romance novel or a letter never opened",
   "hope": {
    "nome": "Make a Scene",
    "texto": "Spend 3 Hope to temporarily Distract a target within Close range, giving them a -2 penalty to their Difficulty."
   },
   "features": [
    {
     "nome": "Rally",
     "texto": "Once per session, describe how you rally the party and give yourself and each of your allies a Rally Die. At level 1, your Rally Die is a d6. A PC can spend their Rally Die to roll it, adding the result to their action roll, reaction roll, damage roll, or to clear a number of Stress equal to the result. At the end of each session, clear all unspent Rally Dice. At level 5, your Rally Die increases to a d8."
    }
   ],
   "subclasses": [
    {
     "nome": "Troubadour",
     "descricao": "Play the Troubadour if you want to play music to bolster your allies.",
     "trait": "Presence",
     "foundation": [
      {
       "nome": "Gifted Performer",
       "texto": "You can play three different types of songs, once each per long rest; describe how you perform for others to gain the listed benefit:\n◦ Relaxing Song: You and all allies within Close range clear a Hit Point.\n◦ Epic Song: Make a target within Close range temporarily Vulnerable.\n◦ Heartbreaking Song: You and all allies within Close range gain a Hope.",
       "limite": "longo",
       "tokens": null,
       "usos": [
        "Relaxing Song",
        "Epic Song",
        "Heartbreaking Song"
       ],
       "parte": "Each song"
      }
     ]
    },
    {
     "nome": "Wordsmith",
     "descricao": "Play the Wordsmith if you want to use clever wordplay and captivate crowds.",
     "trait": "Presence",
     "foundation": [
      {
       "nome": "Rousing Speech",
       "texto": "Once per long rest, you can give a heartfelt, inspiring speech. All allies within Far range clear 2 Stress.",
       "limite": "longo",
       "tokens": null
      },
      {
       "nome": "Heart of a Poet",
       "texto": "After you make an action roll to impress, persuade, or offend someone, you can spend a Hope to add a d4 to the roll.",
       "limite": null,
       "tokens": null
      }
     ]
    }
   ],
   "perguntas": [
    "Who from your community taught you to have such confidence in yourself?",
    "You were in love once. Who did you adore, and how did they hurt you?",
    "You’ve always looked up to another bard. Who are they, and why do you idolize them?"
   ],
   "ligacoes": [
    "What made you realize we were going to be such good friends?",
    "What do I do that annoys you?",
    "Why do you grab my hand at night?"
   ],
   "ducado": "Minstrel, troubadour, teller of legends"
  },
  {
   "nome": "Blood Hunter",
   "dominios": [
    "Blade",
    "Blood"
   ],
   "evasion": 9,
   "hp": 7,
   "itens": "A steel needle or a small vial with an enemy's blood",
   "hope": {
    "nome": "Blood Maledict",
    "texto": "Spend 3 Hope and choose a creature within Far range, or one you saw in a vision from your Grim Psychometry. You have advantage on every action roll against that creature. This lasts until you finish a rest, until you take Severe damage, or until you use this feature again."
   },
   "features": [
    {
     "nome": "Crimson Rite",
     "texto": "Mark a Hit Point to empower one of your active weapons with your own blood. Until you finish your next rest, it deals physical or magic damage (pick one as you use this feature), and each hit with it deals an extra 1d6 damage. The extra damage grows to 2d6 from level 5 and to 3d6 from level 8."
    },
    {
     "nome": "Grim Psychometry",
     "texto": "When you examine a creature, place, or object within Very Close range, you can make a Spellcast Roll (12). On a success, you mark a Stress and see a vision of the most recent violence it was part of. Action rolls to recall lore about anything you saw in that vision have advantage until you finish a rest."
    }
   ],
   "subclasses": [
    {
     "nome": "Order of the Ghost Slayer",
     "descricao": "Play the Order of the Ghost Slayer if you want to hunt the restless dead and grow more dangerous the closer you come to death.",
     "trait": "Agility",
     "foundation": [
      {
       "nome": "Chasing Death",
       "texto": "Your Crimson Rite costs no Hit Point while only 1 to 3 of your Hit Points are unmarked. When just 1 Hit Point is left unmarked, the extra damage of your Crimson Rite uses d8s in place of d6s.",
       "limite": null,
       "tokens": null
      },
      {
       "nome": "Shadowed Grit",
       "texto": "Each time a Duality Dice roll gives the GM a Fear, you can mark a Stress and gain a Hope.",
       "limite": null,
       "tokens": null
      }
     ]
    },
    {
     "nome": "Order of the Mutant",
     "descricao": "Play the Order of the Mutant if you want to brew toxins that reshape your body for the next hunt.",
     "trait": "Agility",
     "foundation": [
      {
       "nome": "Mutagens",
       "texto": "Whenever you finish a rest, you may drink one of the mutagenic toxins you brew. The toxin works until you finish your next rest: one trait you pick gets +1, a different trait you pick gets −1, and you gain one of these benefits.\n• Celerity: While you're Restrained or Vulnerable, you can end that condition on yourself by marking a Stress.\n• Durable: Your Armor Score goes up by 2.\n• Hunter's Senses: You see in complete darkness and have advantage on action rolls to track a creature.",
       "limite": null,
       "tokens": null
      }
     ]
    },
    {
     "nome": "Order of the Lycan",
     "descricao": "Play the Order of the Lycan if you want to wake the wolf in your blood and hunt on four legs.",
     "trait": "Strength",
     "beastform": "Pack Predator",
     "foundation": [
      {
       "nome": "Wolf Form",
       "texto": "Mark a Stress to take your Wolf Form, which is the Pack Predator Beastform. It works like the Druid's Beastform: you can drop out of it at any time, you can't use weapons or cast spells from domain cards while in it, and you drop out of it when you mark your last Hit Point. In any form, your rolls to perceive by hearing or smell have advantage.",
       "limite": null,
       "tokens": null
      }
     ]
    }
   ],
   "perguntas": [
    "Did the hunt run in your family, or are you the first of your blood to practice hemocraft?",
    "Which of your blood relatives taught you the lesson that has kept you alive, and what was it?",
    "What was the first creature, or the first person, that you killed?"
   ],
   "ligacoes": [
    "What rumor about blood magic makes you afraid of me, or afraid for me?",
    "Which bloodshed first brought the two of us together?",
    "Does my vow to rid the world of evildoers sit well with what you believe?"
   ],
   "origem": "The Void",
   "ducado": "Legend hunter for hire, with blood magic: restless souls (Ghost Slayer), brews that change the body (Mutant) or the shape of a wolf (Lycan). The Church calls it witchcraft"
  },
  {
   "nome": "Brawler",
   "dominios": [
    "Valor",
    "Bone"
   ],
   "evasion": 10,
   "hp": 6,
   "itens": "Hand wraps from a mentor or a book about your secret hobby",
   "hope": {
    "nome": "Square Up",
    "texto": "Spend 3 Hope to intimidate a target within Close range, making them temporarily Vulnerable."
   },
   "features": [
    {
     "nome": "I Am the Weapon",
     "texto": "Your barehanded attacks are as strong as any blade. You have a primary weapon called Brawler’s Strike equipped while you have no other Active Weapons. It uses a trait of your choice, has Melee range, and deals d8+d6 physical damage using your Proficiency (both the d8 and d6 scale off your Proficiency). While this weapon is active, you gain a +1 bonus to your Evasion."
    },
    {
     "nome": "Combo Strike",
     "texto": "After rolling damage on a successful attack with a Melee weapon, you can mark a Stress to start a combo strike. When you do, roll your Combo Die and note the result, then continue rolling your Combo Die until the result of your latest roll is lower than the roll that preceded it. You deal extra damage equal to the total of all rolled Combo Die results on this attack. The results can’t be modified by any means.\nYour Combo Die starts as a d4. Once per tier, you can increase your Combo Die by one step as a level advancement option."
    }
   ],
   "subclasses": [
    {
     "nome": "Juggernaut",
     "descricao": "Play the Juggernaut if you want to pulverize your opponents with crushing blows.",
     "trait": null,
     "foundation": [
      {
       "nome": "Rugged",
       "texto": "Gain a permanent +3 bonus to your Severe damage threshold.",
       "limite": null,
       "tokens": null
      },
      {
       "nome": "Overwhelm",
       "texto": "When you succeed on an attack against a target, you can spend a Hope to throw the target within Close range or to force them to mark a Stress.",
       "limite": null,
       "tokens": null
      }
     ]
    },
    {
     "nome": "Martial Artist",
     "descricao": "Play the Martial Artist if you want to use a variety of fighting styles to eliminate your foes.",
     "trait": null,
     "foundation": [
      {
       "nome": "Stance Fighter",
       "texto": "You can channel your inner resolve to shift into martial stances that grant you special benefits in combat.\nTake the Martial Stances sheet and choose two martial stances from Tier 1. Each time you level up your character, choose an additional stance from your tier or lower.",
       "limite": null,
       "tokens": null
      }
     ]
    }
   ],
   "perguntas": [
    "Where did you spend time during your formative years that taught you, directly or indirectly, how to fight in the style you use?",
    "What organization has vowed to kill you on sight, and what did you do to invoke their ire?",
    "Who did you recently lose a fight to that you’re desperate for a rematch against?"
   ],
   "ligacoes": [
    "What is one thing we’re both afraid of?",
    "What do I rely on you for during our travels? How do you feel about it?",
    "I still haven’t forgiven you for something you said to me. What was it, and why did you say it?"
   ],
   "ducado": "Fairground fighter (Juggernaut) or warrior monk (Martial Artist)"
  },
  {
   "nome": "Druid",
   "dominios": [
    "Sage",
    "Arcana"
   ],
   "evasion": 10,
   "hp": 6,
   "itens": "A small bag of rocks and bones or a strange pendant found in the dirt",
   "hope": {
    "nome": "Evolution",
    "texto": "Spend 3 Hope to transform into a Beastform without marking a Stress. When you do, choose one trait to raise by +1 until you drop out of that Beastform."
   },
   "features": [
    {
     "nome": "Beastform",
     "texto": "Mark a Stress to magically transform into a creature of your tier or lower from the Beastform list. You can drop out of this form at any time. While transformed, you can’t use weapons or cast spells from domain cards, but you can still use other features or abilities you have access to. Spells you cast before you transform stay active and last for their normal duration, and you can talk and communicate as normal. Additionally, you gain the Beastform’s features, add their Evasion bonus to your Evasion, and use the trait specified in their statistics for your attack. While you’re in a Beastform, your armor becomes part of your body and you mark Armor Slots as usual; when you drop out of a Beastform, those marked Armor Slots remain marked. If you mark your last Hit Point, you automatically drop out of this form."
    },
    {
     "nome": "Wildtouch",
     "texto": "You can perform harmless, subtle effects that involve nature—such as causing a flower to rapidly grow, summoning a slight gust of wind, or starting a campfire— at will."
    }
   ],
   "subclasses": [
    {
     "nome": "Warden of the Elements",
     "descricao": "Play the Warden of the Elements if you want to embody the natural elements of the wild.",
     "trait": "Instinct",
     "foundation": [
      {
       "nome": "Elemental Incarnation",
       "texto": "Mark a Stress to Channel one of the following elements until you take Severe damage or until your next rest:\n◦ Fire: When an adversary within Melee range deals damage to you, they take 1d10 magic damage.\n◦ Earth: Gain a bonus to your damage thresholds equal to your Proficiency.\n◦ Water: When you deal damage to an adversary within Melee range, all other adversaries within Very Close range must mark a Stress.\n◦ Air: You can hover, gaining advantage on Agility Rolls.",
       "limite": null,
       "tokens": null
      }
     ]
    },
    {
     "nome": "Warden of Renewal",
     "descricao": "Play the Warden of Renewal if you want to use powerful magic to heal your party.",
     "trait": "Instinct",
     "foundation": [
      {
       "nome": "Clarity of Nature",
       "texto": "Once per long rest, you can create a space of natural serenity within Close range. When you spend a few minutes resting within the space, clear Stress equal to your Instinct, distributed as you choose between you and your allies.",
       "limite": "longo",
       "tokens": null
      },
      {
       "nome": "Regeneration",
       "texto": "Touch a creature and spend 3 Hope. That creature clears 1d4 Hit Points.",
       "limite": null,
       "tokens": null
      }
     ]
    }
   ],
   "perguntas": [
    "Why was the community you grew up in so reliant on nature and its creatures?",
    "Who was the first wild animal you bonded with? Why did your bond end?",
    "Who has been trying to hunt you down? What do they want from you?"
   ],
   "ligacoes": [
    "What did you confide in me that makes me leap into danger for you every time?",
    "What animal do I say you remind me of?",
    "What affectionate nickname have you given me?"
   ],
   "ducado": "Pagan priest: burial mounds, hillforts, sacred springs. The Church doesn't like you"
  },
  {
   "nome": "Guardian",
   "dominios": [
    "Valor",
    "Blade"
   ],
   "evasion": 9,
   "hp": 7,
   "itens": "A totem from your mentor or a secret key",
   "hope": {
    "nome": "Frontline Tank",
    "texto": "Spend 3 Hope to clear 2 Armor Slots."
   },
   "features": [
    {
     "nome": "Unstoppable",
     "texto": "Once per long rest, you can become Unstoppable. You gain an Unstoppable Die. At level 1, your Unstoppable Die is a d4. Place it on your character sheet in the space provided, starting with the 1 value facing up. After you make a damage roll that deals 1 or more Hit Points to a target, increase the Unstoppable Die value by one. When the die’s value would exceed its maximum value or when the scene ends, remove the die and drop out of Unstoppable. At level 5, your Unstoppable Die increases to a d6.\nWhile Unstoppable, you gain the following benefits:\n◦ You reduce the severity of physical damage by one threshold (Severe to Major, Major to Minor, Minor to None).\n◦ You add the current value of the Unstoppable Die to your damage roll.\n◦ You can’t be Restrained or Vulnerable.\nTip: If your Unstoppable Die is a d4 and the 4 is currently facing up, you remove the die the next time you would increase it. However, if your Unstoppable Die has increased to a d6 and the 4 is currently facing up, you’ll turn it to 5 the next time you would increase it. In this case, you’ll remove the die after you would need to increase it higher than 6."
    }
   ],
   "subclasses": [
    {
     "nome": "Stalwart",
     "descricao": "Play the Stalwart if you want to take heavy blows and keep fighting.",
     "trait": null,
     "foundation": [
      {
       "nome": "Unwavering",
       "texto": "Gain a permanent +1 bonus to your damage thresholds.",
       "limite": null,
       "tokens": null
      },
      {
       "nome": "Iron Will",
       "texto": "When you take physical damage, you can mark an additional Armor Slot to reduce the severity.",
       "limite": null,
       "tokens": null
      }
     ]
    },
    {
     "nome": "Vengeance",
     "descricao": "Play the Vengeance if you want to strike down enemies who harm you or your allies.",
     "trait": null,
     "foundation": [
      {
       "nome": "At Ease",
       "texto": "Gain an additional Stress slot.",
       "limite": null,
       "tokens": null
      },
      {
       "nome": "Revenge",
       "texto": "When an adversary within Melee range succeeds on an attack against you, you can mark 2 Stress to force the attacker to mark a Hit Point.",
       "limite": null,
       "tokens": null
      }
     ]
    }
   ],
   "perguntas": [
    "Who from your community did you fail to protect, and why do you still think of them?",
    "You’ve been tasked with protecting something important and delivering it somewhere dangerous. What is it, and where does it need to go?",
    "You consider an aspect of yourself to be a weakness. What is it, and how has it affected you?"
   ],
   "ligacoes": [
    "How did I save your life the first time we met?",
    "What small gift did you give me that you notice I always carry with me?",
    "What lie have you told me about yourself that I absolutely believe?"
   ],
   "ducado": "Knight, squire, Order of Santiago"
  },
  {
   "nome": "Ranger",
   "dominios": [
    "Bone",
    "Sage"
   ],
   "evasion": 12,
   "hp": 6,
   "itens": "A trophy from your first kill or a seemingly broken compass",
   "hope": {
    "nome": "Hold Them Off",
    "texto": "Spend 3 Hope when you succeed on an attack with a weapon to use that same roll against two additional adversaries within range of the attack."
   },
   "features": [
    {
     "nome": "Ranger’s Focus",
     "texto": "Spend a Hope and make an attack against a target. On a success, deal your attack’s normal damage and temporarily make the attack’s target your Focus. Until this feature ends or you make a different creature your Focus, you gain the following benefits against your Focus:\n◦ You know precisely what direction they are in.\n◦ When you deal damage to them, they must mark a Stress.\n◦ When you fail an attack against them, you can end your Ranger’s Focus feature to reroll your Duality Dice."
    }
   ],
   "subclasses": [
    {
     "nome": "Beastbound",
     "descricao": "Play the Beastbound if you want to form a deep bond with an animal ally.",
     "trait": "Agility",
     "foundation": [
      {
       "nome": "Companion",
       "texto": "You have an animal companion of your choice (at the GM’s discretion). They stay by your side unless you tell them otherwise.\nTake the Ranger Companion sheet. When you level up your character, choose a level-up option for your companion from this sheet as well.",
       "limite": null,
       "tokens": null
      }
     ]
    },
    {
     "nome": "Wayfinder",
     "descricao": "Play the Wayfinder if you want to hunt your prey and strike with deadly force.",
     "trait": "Agility",
     "foundation": [
      {
       "nome": "Ruthless Predator",
       "texto": "When you make a damage roll, you can mark a Stress to gain a +1 bonus to your Proficiency. Additionally, when you deal Severe damage to an adversary, they must mark a Stress.",
       "limite": null,
       "tokens": null
      },
      {
       "nome": "Path Forward",
       "texto": "When you’re traveling to a place you’ve previously visited or you carry an object that has been at the location before, you can identify the shortest, most direct path to your destination.",
       "limite": null,
       "tokens": null
      }
     ]
    }
   ],
   "perguntas": [
    "A terrible creature hurt your community, and you’ve vowed to hunt them down. What are they, and what unique trail or sign do they leave behind?",
    "Your first kill almost killed you, too. What was it, and what part of you was never the same after that event?",
    "You’ve traveled many dangerous lands, but what is the one place you refuse to go?"
   ],
   "ligacoes": [
    "What friendly competition do we have?",
    "Why do you act differently when we’re alone than when others are around?",
    "What threat have you asked me to watch for, and why are you worried about it?"
   ],
   "ducado": "Huntsman, hunter, border scout (the Beastbound travels with a dog or a falcon)"
  },
  {
   "nome": "Rogue",
   "dominios": [
    "Midnight",
    "Grace"
   ],
   "evasion": 12,
   "hp": 6,
   "itens": "A set of forgery tools or a grappling hook",
   "hope": {
    "nome": "Rogue’s Dodge",
    "texto": "Spend 3 Hope to gain a +2 bonus to your Evasion until the next time an attack succeeds against you. Otherwise, this bonus lasts until your next rest."
   },
   "features": [
    {
     "nome": "Cloaked",
     "texto": "Any time you would be Hidden, you are instead Cloaked. In addition to the benefits of the Hidden condition, while Cloaked you remain unseen if you are stationary when an adversary moves to where they would normally see you. After you make an attack or end a move within line of sight of an adversary, you are no longer Cloaked."
    },
    {
     "nome": "Sneak Attack",
     "texto": "When you succeed on an attack while Cloaked or while an ally is within Melee range of your target, add a number of d6s equal to your tier to your damage roll.\n• Level 1 → Tier 1\n• Levels 2–4 → Tier 2\n• Levels 5–7 → Tier 3\n• Levels 8–10 → Tier 4"
    }
   ],
   "subclasses": [
    {
     "nome": "Nightwalker",
     "descricao": "Play the Nightwalker if you want to manipulate shadows to maneuver through the environment.",
     "trait": "Finesse",
     "foundation": [
      {
       "nome": "Shadow Stepper",
       "texto": "You can move from shadow to shadow. When you move into an area of darkness or a shadow cast by another creature or object, you can mark a Stress to disappear from where you are and reappear inside another shadow within Far range. When you reappear, you are Cloaked.",
       "limite": null,
       "tokens": null
      }
     ]
    },
    {
     "nome": "Syndicate",
     "descricao": "Play the Syndicate if you want to have a web of contacts everywhere you go.",
     "trait": "Finesse",
     "foundation": [
      {
       "nome": "Well-Connected",
       "texto": "When you arrive in a prominent town or environment, you know somebody who calls this place home. Give them a name, note how you think they could be useful, and choose one fact from the following list:\n◦ They owe me a favor, but they’ll be hard to find.\n◦ They’re going to ask for something in exchange.\n◦ They’re always in a great deal of trouble.\n◦ We used to be together. It’s a long story.\n◦ We didn’t part on great terms.",
       "limite": null,
       "tokens": null
      }
     ]
    }
   ],
   "perguntas": [
    "What did you get caught doing that got you exiled from your home community?",
    "You used to have a different life, but you’ve tried to leave it behind. Who from your past is still chasing you?",
    "Who from your past were you most sad to say goodbye to?"
   ],
   "ligacoes": [
    "What did I recently convince you to do that got us both in trouble?",
    "What have I discovered about your past that I hold secret from the others?",
    "Who do you know from my past, and how have they influenced your feelings about me?"
   ],
   "ducado": "Thief, spy, convict on the run"
  },
  {
   "nome": "Seraph",
   "dominios": [
    "Splendor",
    "Valor"
   ],
   "evasion": 9,
   "hp": 7,
   "itens": "A bundle of offerings or a sigil of your god",
   "hope": {
    "nome": "Life Support",
    "texto": "Spend 3 Hope to clear a Hit Point on an ally within Close range."
   },
   "features": [
    {
     "nome": "Prayer Dice",
     "texto": "At the beginning of each session, roll a number of d4s equal to your subclass’s Spellcast trait and place them on your character sheet in the space provided. These are your Prayer Dice. You can spend any number of Prayer Dice to aid yourself or an ally within Far range. You can use a spent die’s value to reduce incoming damage, add to a roll’s result after the roll is made, or gain Hope equal to the result. At the end of each session, clear all unspent Prayer Dice."
    }
   ],
   "subclasses": [
    {
     "nome": "Divine Wielder",
     "descricao": "Play the Divine Wielder if you want to dominate the battlefield with a legendary weapon.",
     "trait": "Strength",
     "foundation": [
      {
       "nome": "Spirit Weapon",
       "texto": "When you have an equipped weapon with a range of Melee or Very Close, it can fly from your hand to attack an adversary within Close range and then return to you. You can mark a Stress to target an additional adversary within range with the same attack roll.",
       "limite": null,
       "tokens": null
      },
      {
       "nome": "Sparing Touch",
       "texto": "Once per long rest, touch a creature and clear 2 Hit Points or 2 Stress from them.",
       "limite": "longo",
       "tokens": null
      }
     ]
    },
    {
     "nome": "Winged Sentinel",
     "descricao": "Play the Winged Sentinel if you want to take flight and strike crushing blows from the sky.",
     "trait": "Strength",
     "foundation": [
      {
       "nome": "Wings of Light",
       "texto": "You can fly. While flying, you can do the following:\n• Mark a Stress to pick up and carry another willing creature approximately your size or smaller.\n• Spend a Hope to deal an extra 1d8 damage on a successful attack.",
       "limite": null,
       "tokens": null
      }
     ]
    }
   ],
   "perguntas": [
    "Which god did you devote yourself to? What incredible feat did they perform for you in a moment of desperation?",
    "How did your appearance change after taking your oath?",
    "In what strange or unique way do you communicate with your god?"
   ],
   "ligacoes": [
    "What promise did you make me agree to, should you die on the battlefield?",
    "Why do you ask me so many questions about my god?",
    "You’ve told me to protect one member of our party above all others, even yourself. Who are they and why?"
   ],
   "ducado": "Someone who works miracles. The Church doesn't know what to do with you yet. Winged Sentinel: the wings are a miraculous apparition"
  },
  {
   "nome": "Sorcerer",
   "dominios": [
    "Arcana",
    "Midnight"
   ],
   "evasion": 10,
   "hp": 6,
   "itens": "A whispering orb or a family heirloom",
   "hope": {
    "nome": "Volatile Magic",
    "texto": "Spend 3 Hope to reroll any number of your damage dice on an attack that deals magic damage."
   },
   "features": [
    {
     "nome": "Arcane Sense",
     "texto": "You can sense the presence of magical people and objects within Close range."
    },
    {
     "nome": "Minor Illusion",
     "texto": "Make a Spellcast Roll (10). On a success, you create a minor visual illusion no larger than yourself within Close range. This illusion is convincing to anyone at Close range or farther."
    },
    {
     "nome": "Channel Raw Power",
     "texto": "Once per long rest, you can place a domain card from your loadout into your vault and choose to either:\n◦ Gain Hope equal to the level of the card.\n◦ Enhance a spell that deals damage, gaining a bonus to your damage roll equal to twice the level of the card."
    }
   ],
   "subclasses": [
    {
     "nome": "Elemental Origin",
     "descricao": "Play the Elemental Origin if you want to channel raw magic to take the shape of a particular element.",
     "trait": "Instinct",
     "foundation": [
      {
       "nome": "Elementalist",
       "texto": "Choose one of the following elements at character creation: air, earth, fire, lightning, water. You can shape this element into harmless effects. Additionally, spend a Hope and describe how your control over this element helps an action roll you’re about to make, then either gain a +2 bonus to the roll or a +3 bonus to the roll’s damage.",
       "limite": null,
       "tokens": null
      }
     ]
    },
    {
     "nome": "Primal Origin",
     "descricao": "Play the Primal Origin if you want to extend the versatility of your spells in powerful ways.",
     "trait": "Instinct",
     "foundation": [
      {
       "nome": "Manipulate Magic",
       "texto": "Your primal origin allows you to modify the essence of magic itself. After you cast a spell or make an attack using a weapon that deals magic damage, you can mark a Stress to do one of the following:\n◦ Extend the spell or attack’s reach by one range\n◦ Gain a +2 bonus to the action roll’s result\n◦ Double a damage die of your choice\n◦ Hit an additional target within range",
       "limite": null,
       "tokens": null
      }
     ]
    }
   ],
   "perguntas": [
    "What did you do that made the people in your community wary of you?",
    "What mentor taught you to control your untamed magic, and why are they no longer able to guide you?",
    "You have a deep fear you hide from everyone. What is it, and why does it scare you?"
   ],
   "ligacoes": [
    "Why do you trust me so deeply?",
    "What did I do that makes you cautious around me?",
    "Why do we keep our shared past a secret?"
   ],
   "ducado": "Innate magic; people are wary of you"
  },
  {
   "nome": "Warlock",
   "dominios": [
    "Dread",
    "Grace"
   ],
   "evasion": 11,
   "hp": 5,
   "itens": "A carving that symbolizes your patron or a ring you can’t remove",
   "hope": {
    "nome": "Patron’s Boon",
    "texto": "When you fail a roll, you can spend 3 Hope to reroll with advantage."
   },
   "features": [
    {
     "nome": "Patron’s Pact",
     "texto": "You have committed yourself to a supernatural entity—such as a god, fae, or demon—in exchange for power. Write their name on your character sheet, then work with your GM to determine their sphere of influence (such as Nature, Chaos, Wisdom, Mischief, Love, War, Justice, or Death). Before making an action roll that relates to your patron’s sphere of influence, you can spend a Favor to call upon their aid, rolling your Patron Die and adding its result to the total. Your Patron Die starts at a d6 and increases to a d8 at level 5."
    },
    {
     "nome": "Favor",
     "texto": "You start with 3 Favor. You can use a downtime move to show tribute to your patron. Describe how and gain Favor equal to your Spellcast trait. Additionally, when you succeed on an action roll with Hope, you can choose to gain a Favor instead of a Hope.\nNote: The maximum Favor you can hold at one time is 6."
    }
   ],
   "subclasses": [
    {
     "nome": "Pact of the Endless",
     "descricao": "Play the Pact of the Endless if you want to stand strong against enemies and avoid death.",
     "trait": "Presence",
     "foundation": [
      {
       "nome": "Patron’s Mantle",
       "texto": "Spend a Favor to cloak yourself in a terrifying aspect of your Patron that lasts until you take Severe damage or the scene ends. While this effect is active, you gain a bonus to your damage thresholds equal to your tier and have advantage on action rolls to intimidate a target.",
       "limite": null,
       "tokens": null
      },
      {
       "nome": "Deathless Embrace",
       "texto": "Once per rest, spend any number of Favor to roll an equal number of Patron Dice. For each result of 4 or higher, clear a Hit Point.",
       "limite": "descanso",
       "tokens": null
      }
     ]
    },
    {
     "nome": "Pact of the Wrathful",
     "descricao": "Play the Pact of the Wrathful if you want to destroy those who act against you.",
     "trait": "Presence",
     "foundation": [
      {
       "nome": "Patron’s Fury",
       "texto": "Spend a Favor to imbue your attacks with your Patron’s power until you deal Severe damage or the scene ends. When you roll damage while this effect is active, you also roll a number of Patron Dice equal to your tier and add their total to the damage dealt.",
       "limite": null,
       "tokens": null
      },
      {
       "nome": "Deadly Vengeance",
       "texto": "When you mark any number of Hit Points from an attack, you can spend a Favor to roll an equal number of Patron Dice. For each result of 4 or higher, the attacker marks a Hit Point.",
       "limite": null,
       "tokens": null
      }
     ]
    }
   ],
   "perguntas": [
    "Who from your community shunned you after you made a pact with your patron?",
    "What desperate situation led you to pledge your life to your patron?",
    "Your patron has given you one task you must accomplish above all else. What is it, and why does it worry you?"
   ],
   "ligacoes": [
    "Why do you think I confide in you about what my patron says and does?",
    "Our relationship has changed since you saw me show tribute to my patron. What did you see, and how has it affected you?",
    "I once did something very foolish, and you’ve never let me live it down. What was it?"
   ],
   "esferas": [
    "Ambition",
    "Artists",
    "Chaos",
    "Darkness",
    "Death",
    "Gamblers",
    "Honor",
    "Justice",
    "Leaders",
    "Love",
    "Mercy",
    "Mischief",
    "Nature",
    "Protectors",
    "Revenge",
    "Scholars",
    "Secrets",
    "Soldiers",
    "Strength",
    "Travelers",
    "Tricksters",
    "Truth",
    "War",
    "Wisdom"
   ],
   "ducado": "A pact with a patron: a saint, a moura (an enchanted maiden), a fae being… The priests call it a pact with the devil"
  },
  {
   "nome": "Warrior",
   "dominios": [
    "Blade",
    "Bone"
   ],
   "evasion": 11,
   "hp": 6,
   "itens": "The drawing of a lover or a sharpening stone",
   "hope": {
    "nome": "No Mercy",
    "texto": "Spend 3 Hope to gain a +1 bonus to your attack rolls until your next rest."
   },
   "features": [
    {
     "nome": "Attack of Opportunity",
     "texto": "If an adversary within Melee range attempts to leave that range, make a reaction roll using a trait of your choice against their Difficulty. Choose one effect on a success, or two if you critically succeed:\n◦ They can’t move from where they are.\n◦ You deal damage to them equal to your primary weapon’s damage.\n◦ You move with them."
    },
    {
     "nome": "Combat Training",
     "texto": "You ignore burden when equipping weapons. When you deal physical damage, you gain a bonus to your damage roll equal to your level."
    }
   ],
   "subclasses": [
    {
     "nome": "Call of the Brave",
     "descricao": "Play the Call of the Brave if you want to use the might of your enemies to fuel your own power.",
     "trait": null,
     "foundation": [
      {
       "nome": "Courage",
       "texto": "When you fail a roll with Fear, you gain a Hope.",
       "limite": null,
       "tokens": null
      },
      {
       "nome": "Battle Ritual",
       "texto": "Once per long rest, before you attempt something incredibly dangerous or face off against a foe who clearly outmatches you, describe what ritual you perform or preparations you make. When you do, clear 2 Stress and gain 2 Hope.",
       "limite": "longo",
       "tokens": null
      }
     ]
    },
    {
     "nome": "Call of the Slayer",
     "descricao": "Play the Call of the Slayer if you want to strike down adversaries with immense force.",
     "trait": null,
     "foundation": [
      {
       "nome": "Slayer",
       "texto": "You gain a pool of dice called Slayer Dice. On a roll with Hope, you can place a d6 on this card instead of gaining a Hope, adding the die to the pool. You can store a number of Slayer Dice equal to your Proficiency. When you make an attack roll or damage roll, you can spend any number of these Slayer Dice, rolling them and adding their result to the roll. At the end of each session, clear any unspent Slayer Dice on this card and gain a Hope per die cleared.",
       "limite": null,
       "tokens": "sessao"
      }
     ]
    }
   ],
   "perguntas": [
    "Who taught you to fight, and why did they stay behind when you left home?",
    "Somebody defeated you in battle years ago and left you to die. Who was it, and how did they betray you?",
    "What legendary place have you always wanted to visit, and why is it so special?"
   ],
   "ligacoes": [
    "We knew each other long before this party came together. How?",
    "What mundane task do you usually help me with off the battlefield?",
    "What fear am I helping you overcome?"
   ],
   "ducado": "Soldier, mercenary, Knight of the Hatchet or of Santiago"
  },
  {
   "nome": "Witch",
   "dominios": [
    "Sage",
    "Dread"
   ],
   "evasion": 10,
   "hp": 6,
   "itens": "A small, harmless pet or a scrying stone",
   "hope": {
    "nome": "Witch’s Charm",
    "texto": "When you or an ally within Far range fails an action roll, you can spend 3 Hope to change it into a success with Fear instead."
   },
   "features": [
    {
     "nome": "Hex",
     "texto": "Mark a Stress to temporarily Hex a target within Far range. While Hexed, the target gains a penalty to their damage rolls and Difficulty equal to your tier. The maximum number of creatures you can Hex at one time is equal to your Spellcast trait."
    },
    {
     "nome": "Commune",
     "texto": "Once per long rest during a moment of calm, you can commune with an ancestor, a deity, a spirit, or an otherworldly being. Ask them a question, then roll a number of d6s equal to your Spellcast trait. Choose one of the results and reference the chart below for the effect.\n• 1–3: You taste a flavor, smell a scent, or feel a sensation relevant to the answer.\n• 4–5: You hear sounds or see a vision relevant to the answer.\n• 6: You psychically experience a scene relevant to the answer as if you were there."
    }
   ],
   "subclasses": [
    {
     "nome": "Hedge",
     "descricao": "Play the Hedge if you want to use your craft to empower yourself and your party.",
     "trait": "Knowledge",
     "foundation": [
      {
       "nome": "Herbal Remedies",
       "texto": "When you or an ally in the scene clears 1 or more Hit Points or Stress as the result of using a consumable, increase the number cleared by 1.",
       "limite": null,
       "tokens": null
      },
      {
       "nome": "Enchanted Talisman",
       "texto": "Once per rest, you can imbue a small item with your protective essence. Spend any number of Hope to place an equal number of tokens on this card. When the person holding the talisman takes damage, spend a token to reduce the number of Hit Points they mark by one. Clear all tokens from this card when you take a rest.",
       "limite": "descanso",
       "tokens": "descanso"
      }
     ]
    },
    {
     "nome": "Moon",
     "descricao": "Play the Moon if you want to embody celestial power to amplify your magic.",
     "trait": "Instinct",
     "foundation": [
      {
       "nome": "Night’s Glamour",
       "texto": "Make a Spellcast Roll (13) to Glamour yourself in a bewitching facade. While Glamoured, you have advantage on rolls that leverage your illusory appearance. Additionally, adversaries within Close range must mark a Stress to attack you.\nUnless you mark a Stress to maintain your Glamour, it drops when you mark a Hit Point or deal damage.",
       "limite": null,
       "tokens": null
      }
     ]
    }
   ],
   "perguntas": [
    "Who from your community feared your magical craft? What rumor did they spread about you, and what truth did it contain?",
    "You once used your power to help someone in a dire situation. Who were they, and why did they come to you?",
    "Your magic once opened a door best left closed. Who or what was on the other side?"
   ],
   "ligacoes": [
    "What unique ritual or practice have I taught you that we now perform together?",
    "I once appeared to you in a dream and shared a vision of the future. What did I tell you?",
    "What do you typically come to me for advice about?"
   ],
   "ducado": "Folk healer or wise woman (Hedge), or witch (Moon). Beware the bishop"
  },
  {
   "nome": "Wizard",
   "dominios": [
    "Codex",
    "Splendor"
   ],
   "evasion": 11,
   "hp": 5,
   "itens": "A book you’re trying to translate or a tiny, harmless elemental pet",
   "hope": {
    "nome": "Not This Time",
    "texto": "Spend 3 Hope to force an adversary within Far range to reroll an attack or damage roll."
   },
   "features": [
    {
     "nome": "Prestidigitation",
     "texto": "You can perform harmless, subtle magical effects at will. For example, you can change an object’s color, create a smell, light a candle, cause a tiny object to float, illuminate a room, or repair a small object."
    },
    {
     "nome": "Strange Patterns",
     "texto": "Choose a number between 1 and 12. When you roll that number on a Duality Die, gain a Hope or clear a Stress.\nYou can change this number when you take a long rest."
    }
   ],
   "subclasses": [
    {
     "nome": "School of Knowledge",
     "descricao": "Play the School of Knowledge if you want a keen understanding of the world around you.",
     "trait": "Knowledge",
     "foundation": [
      {
       "nome": "Prepared",
       "texto": "Take an additional domain card of your level or lower from a domain you have access to.",
       "limite": null,
       "tokens": null
      },
      {
       "nome": "Adept",
       "texto": "When you Utilize an Experience, you can mark a Stress instead of spending a Hope. If you do, double your Experience modifier for that roll.",
       "limite": null,
       "tokens": null
      }
     ]
    },
    {
     "nome": "School of War",
     "descricao": "Play the School of War if you want to utilize trained magic for violence.",
     "trait": "Knowledge",
     "foundation": [
      {
       "nome": "Battlemage",
       "texto": "You’ve focused your studies on becoming an unconquerable force on the battlefield. Gain an additional Hit Point slot.",
       "limite": null,
       "tokens": null
      },
      {
       "nome": "Face Your Fear",
       "texto": "When you succeed with Fear on an attack roll, you deal an extra 1d10 magic damage.",
       "limite": null,
       "tokens": null
      }
     ]
    }
   ],
   "perguntas": [
    "What responsibilities did your community once count on you for? How did you let them down?",
    "You’ve spent your life searching for a book or object of great significance. What is it, and why is it so important to you?",
    "You have a powerful rival. Who are they, and why are you so determined to defeat them?"
   ],
   "ligacoes": [
    "What favor have I asked of you that you’re not sure you can fulfill?",
    "What weird hobby or strange fascination do we both share?",
    "What secret about yourself have you entrusted only to me?"
   ],
   "ducado": "Arcane scholar (Salamanca, Córdoba, Souto dos Magos)"
  }
 ],
 "tracos": [
  {
   "nome": "Agility",
   "verbos": [
    "Sprint",
    "Leap",
    "Maneuver"
   ]
  },
  {
   "nome": "Strength",
   "verbos": [
    "Lift",
    "Smash",
    "Grapple"
   ]
  },
  {
   "nome": "Finesse",
   "verbos": [
    "Control",
    "Hide",
    "Tinker"
   ]
  },
  {
   "nome": "Instinct",
   "verbos": [
    "Perceive",
    "Sense",
    "Navigate"
   ]
  },
  {
   "nome": "Presence",
   "verbos": [
    "Charm",
    "Perform",
    "Deceive"
   ]
  },
  {
   "nome": "Knowledge",
   "verbos": [
    "Recall",
    "Analyze",
    "Comprehend"
   ]
  }
 ],
 "ancestralidades": [
  {
   "nome": "Giant",
   "features": [
    {
     "nome": "Endurance",
     "texto": "Gain an additional Hit Point slot at character creation.",
     "limite": null,
     "tokens": null
    },
    {
     "nome": "Reach",
     "texto": "Treat any weapon, ability, spell, or other feature that has a Melee range as though it has a Very Close range instead.",
     "limite": null,
     "tokens": null
    }
   ],
   "ducado": "Giants (very tall people)"
  },
  {
   "nome": "Human",
   "features": [
    {
     "nome": "High Stamina",
     "texto": "Gain an additional Stress slot at character creation.",
     "limite": null,
     "tokens": null
    },
    {
     "nome": "Adaptability",
     "texto": "When you fail a roll that utilized one of your Experiences, you can mark a Stress to reroll.",
     "limite": null,
     "tokens": null
    }
   ],
   "ducado": "Humans"
  },
  {
   "nome": "Halfling",
   "features": [
    {
     "nome": "Luckbringer",
     "texto": "At the start of each session, everyone in your party gains a Hope.",
     "limite": null,
     "tokens": null
    },
    {
     "nome": "Internal Compass",
     "texto": "When you roll a 1 on your Hope Die, you can reroll it.",
     "limite": null,
     "tokens": null
    }
   ],
   "ducado": "Small folk (short people)"
  },
  {
   "nome": "Dwarf",
   "features": [
    {
     "nome": "Thick Skin",
     "texto": "When you take Minor damage, you can mark 2 Stress instead of marking a Hit Point.",
     "limite": null,
     "tokens": null
    },
    {
     "nome": "Increased Fortitude",
     "texto": "Spend 3 Hope to halve incoming physical damage.",
     "limite": null,
     "tokens": null
    }
   ],
   "ducado": "Dwarves"
  }
 ],
 "comunidades": [
  {
   "nome": "Duneborne",
   "feature": {
    "nome": "Oasis",
    "texto": "During a short rest, you or an ally can reroll a die used for a downtime move and take the higher result.",
    "limite": null,
    "tokens": null
   },
   "ducado": "Salt-pan folk",
   "quem": "Salt workers and fishermen from the coast's dunes and lagoons, from Alavário (Aveiro) southward",
   "perguntas": [
    "Who owns the salt pans where you worked?",
    "Which boat did you see sink on the sandbar, and what washed up on the beach?"
   ]
  },
  {
   "nome": "Freeborne",
   "feature": {
    "nome": "Unbound",
    "texto": "Once per session when you roll with Fear, you can change it into a roll with Hope instead.",
    "limite": "sessao",
    "tokens": null
   },
   "ducado": "Freed folk",
   "quem": "Freed slaves (Bishop Rosendo frees many, sometimes by buying them) and ransomed captives",
   "perguntas": [
    "Who freed you, and what do you owe them?",
    "What are you doing with the freedom you were given back?"
   ]
  },
  {
   "nome": "Frostborne",
   "feature": {
    "nome": "Hardy",
    "texto": "When you take a rest, you clear a Hit Point.",
    "limite": null,
    "tokens": null
   },
   "ducado": "Snow folk",
   "quem": "People who live on the peaks where winter closes the roads: Estrela, Larouco, the summer pastures of Castro Laboreiro",
   "perguntas": [
    "Which winter does no one in your family forget?",
    "What do you hear on the peaks on snowstorm nights?"
   ]
  },
  {
   "nome": "Hearthborne",
   "feature": {
    "nome": "Close-Knit",
    "texto": "Once per long rest, you can spend any number of Hope to grant an ally within Far range an equal number of Hope.",
    "limite": "longo",
    "tokens": null
   },
   "ducado": "Village folk",
   "quem": "Farmers from the estates and villages, from the towns of the Terra de Santa Maria and the Minho",
   "perguntas": [
    "Which feast or pilgrimage from your homeland would you never miss?",
    "Who there is still waiting for you to come back?"
   ]
  },
  {
   "nome": "Highborne",
   "feature": {
    "nome": "Privilege",
    "texto": "You have advantage on rolls to consort with nobles, negotiate prices, or leverage your reputation to get what you want.",
    "limite": null,
    "tokens": null
   },
   "ducado": "Noble houses",
   "quem": "Nobles and lesser lords of the houses of Maia, Baião and Coimbra, and of the Duchess's court",
   "perguntas": [
    "Which noble house do you belong to, and which side is it on, Mumadona's or Gonçalo's?",
    "What family duty did you leave unfulfilled?"
   ]
  },
  {
   "nome": "Loreborne",
   "feature": {
    "nome": "Well-Read",
    "texto": "You have advantage on rolls that involve the history, culture, or politics of a prominent person or place.",
    "limite": null,
    "tokens": null
   },
   "ducado": "Learned folk",
   "quem": "Literate clergy, copyists, students from Salamanca or Córdoba, Jewish physicians, Mozarab scholars",
   "perguntas": [
    "Where did you study, and what forbidden book did you read?",
    "Which teacher taught you to doubt?"
   ]
  },
  {
   "nome": "Orderborne",
   "feature": {
    "nome": "Dedicated",
    "texto": "Record three sayings or values your upbringing instilled in you. Once per rest, when you describe how you’re embodying one of these principles through your current action, you can roll a d20 as your Hope Die.",
    "limite": "descanso",
    "tokens": null
   },
   "ducado": "Folk of the rule",
   "quem": "Raised in a Benedictine monastery, or in the orders of Santiago or of the Hatchet",
   "perguntas": [
    "Which monastery or order raised you? Why are you now traveling with a company that has no lord?",
    "Which oath weighs on you most?"
   ]
  },
  {
   "nome": "Reborne",
   "feature": {
    "nome": "Found Family",
    "texto": "Once per rest, you can spend a Hope to use an ally’s Experience as if it were your own. When you do so, describe how your time with that ally prepared you for this moment.\nWhen you join a new community or rediscover your old one, you can permanently trade this card for that one instead.",
    "limite": "descanso",
    "tokens": null
   },
   "ducado": "The uprooted",
   "quem": "Those who lost their community: converts, Mozarabs who fled the south, captives who came back and no longer belong, people cast out of their village",
   "perguntas": [
    "Which community did you lose, and why?",
    "Which of its customs do you still keep?"
   ]
  },
  {
   "nome": "Ridgeborne",
   "feature": {
    "nome": "Steady",
    "texto": "You have advantage on rolls to traverse dangerous cliffs and ledges, navigate harsh environments, and use your survival knowledge.",
    "limite": null,
    "tokens": null
   },
   "ducado": "Highlanders",
   "quem": "Shepherds, hunters and guides from the mountains: Gerês, Marão, Montemuro, Caramulo",
   "perguntas": [
    "Which mountains do you come from, and what creature lives there?",
    "What does your village never talk about?"
   ]
  },
  {
   "nome": "Seaborne",
   "feature": {
    "nome": "Know the Tide",
    "texto": "You can sense the ebb and flow of life. When you roll with Fear, place a token on your community card. You can hold a number of tokens equal to your level. Before you make an action roll, you can spend any number of these tokens to gain a +1 bonus to the roll for each token spent. At the end of each session, clear all unspent tokens.",
    "limite": null,
    "tokens": "sessao"
   },
   "ducado": "Sea and river folk",
   "quem": "Fishermen from Portucale's Ribeira (the riverside quarter) and the coast, boatmen of the Douro and the Mondego",
   "perguntas": [
    "What did you lose to the sea, or to the Northmen?",
    "Which tágide or ondina (water spirit) did you see from the beach?"
   ]
  },
  {
   "nome": "Slyborne",
   "feature": {
    "nome": "Scoundrel",
    "texto": "You have advantage on rolls to negotiate with criminals, detect lies, or find a safe place to hide.",
    "limite": null,
    "tokens": null
   },
   "ducado": "Outlaws",
   "quem": "Mountain highwaymen, smugglers, relic forgers, convicts on the run",
   "perguntas": [
    "What crime did you commit (or were accused of), and what was the sentence?",
    "Who from your old gang is still looking for you?"
   ]
  },
  {
   "nome": "Underborne",
   "feature": {
    "nome": "Low-Light Living",
    "texto": "When you’re in an area with low light or heavy shadow, you have advantage on rolls to hide, investigate, or perceive details within that area.",
    "limite": null,
    "tokens": null
   },
   "ducado": "Mine folk",
   "quem": "Miners from the Roman gold galleries (Três Minas, near Chaves) and the tin mines, and those who live in the tunnels under the hillforts",
   "perguntas": [
    "Which gallery does your family never let anyone open?",
    "What did you see down there that no one believes?"
   ]
  },
  {
   "nome": "Wanderborne",
   "feature": {
    "nome": "Nomadic Pack",
    "texto": "Add a Nomadic Pack to your inventory. Once per session, you can spend a Hope to reach into this pack and pull out a mundane item that’s useful to your situation. Work with the GM to figure out what item you take out.",
    "limite": "sessao",
    "tokens": null
   },
   "ducado": "Road folk",
   "quem": "Muleteers, Jewish and Mozarab merchants, wandering minstrels, pilgrims to Santiago",
   "perguntas": [
    "Which road did you travel?",
    "Who did you leave at each end of it?"
   ]
  },
  {
   "nome": "Warborne",
   "feature": {
    "nome": "Brave Face",
    "texto": "Once per session when you would be forced to mark a Stress, you can spend a Hope instead..",
    "limite": "sessao",
    "tokens": null
   },
   "ducado": "Border folk",
   "quem": "Those who grew up in the lands of Coimbra, Viseu and Soure, always waiting for the next raid (Moorish or Northman), and the soldiers of the levies",
   "perguntas": [
    "Which raid destroyed your home, and which side did it come from?",
    "Who from the other side of the border once saved you?"
   ]
  },
  {
   "nome": "Wildborne",
   "feature": {
    "nome": "Lightfoot",
    "texto": "Your movement is naturally silent. You have advantage on rolls to move without being heard.",
    "limite": null,
    "tokens": null
   },
   "ducado": "Grove folk",
   "quem": "Charcoal burners, woodcutters and hunters who live in the chestnut groves and oak woods, near the mouras and the jãs (warrior fairies)",
   "perguntas": [
    "Which old custom does your village keep in hiding?",
    "Which wood or spring does your family protect?"
   ]
  }
 ],
 "cartas": [
  {
   "nome": "Rune Ward",
   "dominio": "Arcana",
   "nivel": 1,
   "tipo": "Spell",
   "recall": 0,
   "texto": "You have a deeply personal trinket that can be infused with protective magic and held as a ward by you or an ally. Describe what it is and why it’s important to you. The ward’s holder can spend a Hope to reduce incoming damage by 1d8.\nIf the Ward Die result is 8, the ward’s power ends after it reduces damage this turn. It can be recharged for free on your next rest.",
   "limite": null,
   "tokens": null,
   "recarga": "descanso",
   "parte": "Ward"
  },
  {
   "nome": "Unleash Chaos",
   "dominio": "Arcana",
   "nivel": 1,
   "tipo": "Spell",
   "recall": 1,
   "texto": "At the beginning of a session, place a number of tokens equal to your Spellcast trait on this card.\nMake a Spellcast Roll against a target within Far range and spend any number of tokens to channel raw energy from within yourself to unleash against them. On a success, roll a number of d10s equal to the tokens you spent and deal that much magic damage to the target. Mark a Stress to replenish this card with tokens (up to your Spellcast trait).\nAt the end of each session, clear all unspent tokens.",
   "limite": null,
   "tokens": "sessao"
  },
  {
   "nome": "Wall Walk",
   "dominio": "Arcana",
   "nivel": 1,
   "tipo": "Spell",
   "recall": 1,
   "texto": "Spend a Hope to allow a creature you can touch to climb on walls and ceilings as easily as walking on the ground. This lasts until the end of the scene or you cast Wall Walk again",
   "limite": null,
   "tokens": null
  },
  {
   "nome": "Get Back Up",
   "dominio": "Blade",
   "nivel": 1,
   "tipo": "Ability",
   "recall": 1,
   "texto": "When you take Severe damage, you can mark a Stress to reduce the severity by one threshold.",
   "limite": null,
   "tokens": null
  },
  {
   "nome": "Not Good Enough",
   "dominio": "Blade",
   "nivel": 1,
   "tipo": "Ability",
   "recall": 1,
   "texto": "When you roll your damage dice, you can reroll any 1s or 2s.",
   "limite": null,
   "tokens": null
  },
  {
   "nome": "Whirlwind",
   "dominio": "Blade",
   "nivel": 1,
   "tipo": "Ability",
   "recall": 0,
   "texto": "When you make a successful attack against a target within Very Close range, you can spend a Hope to use the attack against all other targets within Very Close range. All additional adversaries you succeed against with this ability take half damage.",
   "limite": null,
   "tokens": null
  },
  {
   "nome": "Blood Spike",
   "dominio": "Blood",
   "nivel": 1,
   "tipo": "Spell",
   "recall": 1,
   "texto": "Make a Spellcast Roll against a target within Far range. On a success, you mark a Stress and hit it for d10 magic damage using your Proficiency; if the roll succeeded with Hope, the target marks a Stress as well. If you roll with Fear, you mark a Stress.",
   "origem": "The Void",
   "limite": null,
   "tokens": null
  },
  {
   "nome": "Lifeblood Talisman",
   "dominio": "Blood",
   "nivel": 1,
   "tipo": "Spell",
   "recall": 0,
   "texto": "Mark a Hit Point to make a talisman of your own life essence, which appears in your hand. Whoever carries it can spend a Hope, each time they would mark 2 or more Hit Points, to mark 1 Hit Point fewer. The talisman is gone when none of your Hit Points are marked or when you cast this spell again.",
   "origem": "The Void",
   "limite": null,
   "tokens": null
  },
  {
   "nome": "Power Through Pain",
   "dominio": "Blood",
   "nivel": 1,
   "tipo": "Ability",
   "recall": 1,
   "texto": "While at least one of your Hit Points is marked, add twice the number of your marked Hit Points to your damage rolls.",
   "origem": "The Void",
   "limite": null,
   "tokens": null
  },
  {
   "nome": "Deft Maneuvers",
   "dominio": "Bone",
   "nivel": 1,
   "tipo": "Ability",
   "recall": 0,
   "texto": "Once per rest, mark a Stress to sprint anywhere within Far range without making an Agility Roll to get there. If you end this movement within Melee range of an adversary and immediately make an attack against them, gain a +1 bonus to the attack roll.",
   "limite": "descanso",
   "tokens": null
  },
  {
   "nome": "I See It Coming",
   "dominio": "Bone",
   "nivel": 1,
   "tipo": "Ability",
   "recall": 1,
   "texto": "When you’re targeted by an attack made from beyond Melee range, you can mark a Stress to roll a d4 and gain a bonus to your Evasion equal to the result against the attack.",
   "limite": null,
   "tokens": null
  },
  {
   "nome": "Untouchable",
   "dominio": "Bone",
   "nivel": 1,
   "tipo": "Ability",
   "recall": 1,
   "texto": "Gain a bonus to your Evasion equal to half your Agility.",
   "limite": null,
   "tokens": null
  },
  {
   "nome": "Book of Ava",
   "dominio": "Codex",
   "nivel": 1,
   "tipo": "Grimoire",
   "recall": 2,
   "texto": "Power Push: Make a Spellcast Roll against a target within Melee range. On a success, they’re knocked back to Far range and take d10+2 magic damage using your Proficiency.\nTava’s Armor: Spend a Hope to give a target you can touch a +1 bonus to their Armor Score until their next rest or you cast Tava’s Armor again.\nIce Spike: Make a Spellcast Roll (12) to summon a large ice spike within Far range. If you use it as a weapon, make the Spellcast Roll against the target’s Difficulty instead. On a success, deal d6 physical damage using your Proficiency.",
   "limite": null,
   "tokens": null
  },
  {
   "nome": "Book of Illiat",
   "dominio": "Codex",
   "nivel": 1,
   "tipo": "Grimoire",
   "recall": 2,
   "texto": "Slumber: Make a Spellcast Roll against a target within Very Close range. On a success, they’re Asleep until they take damage or the GM spends a Fear on their turn to clear this condition.\nArcane Barrage: Once per rest, spend any number of Hope and shoot magical projectiles that strike a target of your choice within Close range. Roll a number of d6s equal to the Hope spent and deal that much magic damage to the target.\nTelepathy: Spend a Hope to open a line of mental communication with one target you can see. This connection lasts until your next rest or you cast Telepathy again.",
   "limite": "descanso",
   "tokens": null,
   "parte": "Arcane Barrage"
  },
  {
   "nome": "Book of Tyfar",
   "dominio": "Codex",
   "nivel": 1,
   "tipo": "Grimoire",
   "recall": 2,
   "texto": "Wild Flame: Make a Spellcast Roll against up to three adversaries within Melee range. Targets you succeed against take 2d6 magic damage and must mark a Stress as flames erupt from your hand.\nMagic Hand: You conjure a magical hand with the same size and strength as your own within Far range.\nMysterious Mist: Make a Spellcast Roll (13) to cast a temporary thick fog that gathers in a stationary area within Very Close range. The fog heavily obscures this area and everything in it.",
   "limite": null,
   "tokens": null
  },
  {
   "nome": "Blighting Strike",
   "dominio": "Dread",
   "nivel": 1,
   "tipo": "Spell",
   "recall": 1,
   "texto": "Make a Spellcast Roll against a target within Far range. On a success:\n◦ On a roll with Hope, deal d6+1 magic damage using your Proficiency. On a roll with Fear, deal d10+1 magic damage using your Proficiency.\n◦ The target’s next successful attack deals half damage.\nOn a failure, you must spend a Hope or mark a Stress.",
   "limite": null,
   "tokens": null
  },
  {
   "nome": "Umbral Veil",
   "dominio": "Dread",
   "nivel": 1,
   "tipo": "Spell",
   "recall": 1,
   "texto": "Once per rest, you can mark a Stress to encase yourself in shadowy energy. When you do, place a number of tokens on this card equal to the number of Fear in the GM’s pool. After an attack roll is made against you, you can spend any number of tokens to give the result a −1 penalty per token spent. At the end of the scene, clear all unspent tokens.",
   "limite": "descanso",
   "tokens": "cena"
  },
  {
   "nome": "Voice of Dread",
   "dominio": "Dread",
   "nivel": 1,
   "tipo": "Spell",
   "recall": 0,
   "texto": "You can magically speak to a creature you can see, tormenting them with your words. Make a Spellcast Roll against them. On a success, they must mark a Stress and are frozen with terror, making them temporarily Restrained.",
   "limite": null,
   "tokens": null
  },
  {
   "nome": "Deft Deceiver",
   "dominio": "Grace",
   "nivel": 1,
   "tipo": "Ability",
   "recall": 0,
   "texto": "Spend a Hope to gain advantage on a roll to deceive or trick someone into believing a lie you tell them.",
   "limite": null,
   "tokens": null
  },
  {
   "nome": "Enrapture",
   "dominio": "Grace",
   "nivel": 1,
   "tipo": "Spell",
   "recall": 0,
   "texto": "Make a Spellcast Roll against a target within Close range. On a success, they become temporarily Enraptured. While Enraptured, a target’s attention is fixed on you, narrowing their field of view and drowning out any sound but your voice. Once per rest on a success, you can mark a Stress to force the Enraptured target to mark a Stress as well.",
   "limite": "descanso",
   "tokens": null,
   "parte": "Force a Stress"
  },
  {
   "nome": "Inspirational Words",
   "dominio": "Grace",
   "nivel": 1,
   "tipo": "Ability",
   "recall": 1,
   "texto": "Your speech is imbued with power. After a long rest, place a number of tokens on this card equal to your Presence. When you speak with an ally, you can spend a token from this card to give them one benefit from the following options:\n◦ Your ally clears a Stress.\n◦ Your ally clears a Hit Point.\n◦ Your ally gains a Hope.\nWhen you take a long rest, clear all unspent tokens.",
   "limite": null,
   "tokens": "longo"
  },
  {
   "nome": "Pick and Pull",
   "dominio": "Midnight",
   "nivel": 1,
   "tipo": "Ability",
   "recall": 0,
   "texto": "You have advantage on action rolls to pick nonmagical locks, disarm nonmagical traps, or steal items from a target (either through stealth or by force).",
   "limite": null,
   "tokens": null
  },
  {
   "nome": "Rain of Blades",
   "dominio": "Midnight",
   "nivel": 1,
   "tipo": "Spell",
   "recall": 1,
   "texto": "Spend a Hope to make a Spellcast Roll and conjure throwing blades that strike out at all targets within Very Close range. Targets you succeed against take d8+2 magic damage using your Proficiency. If a target you hit is Vulnerable, they take an extra 1d8 damage.",
   "limite": null,
   "tokens": null
  },
  {
   "nome": "Uncanny Disguise",
   "dominio": "Midnight",
   "nivel": 1,
   "tipo": "Spell",
   "recall": 0,
   "texto": "When you have a few minutes to prepare, you can mark a Stress to don the facade of any humanoid you can picture clearly in your mind. While disguised, you have advantage on Presence Rolls to avoid scrutiny.\nPlace a number of tokens equal to your Spellcast trait on this card. When you take an action while disguised, spend a token from this card. After the action that spends the last token is resolved, the disguise drops.",
   "limite": null,
   "tokens": "manual"
  },
  {
   "nome": "Gifted Tracker",
   "dominio": "Sage",
   "nivel": 1,
   "tipo": "Ability",
   "recall": 0,
   "texto": "When you’re tracking a specific creature or group of creatures based on signs of their passage, you can spend any number of Hope and ask the GM that many questions from the following list.\n◦ What direction did they go?\n◦ How long ago did they pass through?\n◦ What were they doing in this location?\n◦ How many of them were here?\nWhen you encounter creatures you’ve tracked in this way, gain a +1 bonus to your Evasion against them.",
   "limite": null,
   "tokens": null
  },
  {
   "nome": "Nature’s Tongue",
   "dominio": "Sage",
   "nivel": 1,
   "tipo": "Ability",
   "recall": 0,
   "texto": "You can speak the language of the natural world. When you want to speak to the plants and animals around you, make an Instinct Roll (12). On a success, they’ll give you the information they know. On a roll with Fear, their knowledge might be limited or come at a cost. Additionally, before you make a Spellcast Roll while within a natural environment, you can spend a Hope to gain a +2 bonus to the roll.",
   "limite": null,
   "tokens": null
  },
  {
   "nome": "Vicious Entangle",
   "dominio": "Sage",
   "nivel": 1,
   "tipo": "Spell",
   "recall": 1,
   "texto": "Make a Spellcast Roll against a target within Far range. On a success, roots and vines reach out from the ground, dealing 1d8+1 physical damage and temporarily Restraining the target. Additionally on a success, you can spend a Hope to temporarily Restrain another adversary within Very Close range of your target.",
   "limite": null,
   "tokens": null
  },
  {
   "nome": "Bolt Beacon",
   "dominio": "Splendor",
   "nivel": 1,
   "tipo": "Spell",
   "recall": 1,
   "texto": "Make a Spellcast Roll against a target within Far range. On a success, spend a Hope to send a bolt of shimmering light toward them, dealing d8+2 magic damage using your Proficiency. The target becomes temporarily Vulnerable and glows brightly until this condition is cleared.",
   "limite": null,
   "tokens": null
  },
  {
   "nome": "Mending Touch",
   "dominio": "Splendor",
   "nivel": 1,
   "tipo": "Spell",
   "recall": 1,
   "texto": "You lay your hands upon a creature and channel healing magic to close their wounds. When you can take a few minutes to focus on the target you’re helping, you can spend 2 Hope to clear a Hit Point or a Stress on them.\nOnce per long rest, when you spend this healing time learning something new about them or revealing something about yourself, you can clear 2 Hit Points or 2 Stress on them instead.",
   "limite": "longo",
   "tokens": null,
   "parte": "2 HP or 2 Stress"
  },
  {
   "nome": "Reassurance",
   "dominio": "Splendor",
   "nivel": 1,
   "tipo": "Ability",
   "recall": 0,
   "texto": "Once per rest, after an ally attempts an action roll but before the consequences take place, you can offer assistance or words of support. When you do, your ally can reroll their dice.",
   "limite": "descanso",
   "tokens": null
  },
  {
   "nome": "Bare Bones",
   "dominio": "Valor",
   "nivel": 1,
   "tipo": "Ability",
   "recall": 0,
   "texto": "When you choose not to equip armor, you have a base Armor Score of 3 + your Strength and use the following as your base damage thresholds:\n◦ Tier 1: 9/19\n◦ Tier 2: 11/24\n◦ Tier 3: 13/31\n◦ Tier 4: 15/38",
   "limite": null,
   "tokens": null
  },
  {
   "nome": "Forceful Push",
   "dominio": "Valor",
   "nivel": 1,
   "tipo": "Ability",
   "recall": 0,
   "texto": "Make an attack with your primary weapon against a target within Melee range. On a success, you deal damage and knock them back to Close range. On a success with Hope, add a d6 to your damage roll. Additionally, you can spend a Hope to make them temporarily Vulnerable.",
   "limite": null,
   "tokens": null
  },
  {
   "nome": "I Am Your Shield",
   "dominio": "Valor",
   "nivel": 1,
   "tipo": "Ability",
   "recall": 1,
   "texto": "When an ally within Very Close range would take damage, you can mark a Stress to stand in the way and make yourself the target of the attack instead. When you take damage from this attack, you can mark any number of Armor Slots.",
   "limite": null,
   "tokens": null
  }
 ],
 "armasPrimarias": [
  {
   "nome": "Broadsword",
   "trait": "Agility",
   "range": "Melee",
   "dano": "d8 phy",
   "burden": "One-Handed",
   "feature": {
    "nome": "Reliable",
    "texto": "+1 to attack rolls"
   },
   "magica": false
  },
  {
   "nome": "Katana",
   "trait": "Agility",
   "range": "Melee",
   "dano": "d10+3 phy",
   "burden": "Two-Handed",
   "feature": {
    "nome": "Quick",
    "texto": "When you make an attack, you can mark a Stress to target another creature within range."
   },
   "magica": false
  },
  {
   "nome": "Longsword",
   "trait": "Agility",
   "range": "Melee",
   "dano": "d10+3 phy",
   "burden": "Two-Handed",
   "feature": null,
   "magica": false
  },
  {
   "nome": "Battleaxe",
   "trait": "Strength",
   "range": "Melee",
   "dano": "d10+3 phy",
   "burden": "Two-Handed",
   "feature": null,
   "magica": false
  },
  {
   "nome": "Brass Knuckles",
   "trait": "Strength",
   "range": "Melee",
   "dano": "d8+1 phy",
   "burden": "One-Handed",
   "feature": null,
   "magica": false
  },
  {
   "nome": "Greatsword",
   "trait": "Strength",
   "range": "Melee",
   "dano": "d10+3 phy",
   "burden": "Two-Handed",
   "feature": {
    "nome": "Massive",
    "texto": "−1 to Evasion; on a successful attack, roll an additional damage die and discard the lowest result."
   },
   "magica": false
  },
  {
   "nome": "Mace",
   "trait": "Strength",
   "range": "Melee",
   "dano": "d8+1 phy",
   "burden": "One-Handed",
   "feature": null,
   "magica": false
  },
  {
   "nome": "Warhammer",
   "trait": "Strength",
   "range": "Melee",
   "dano": "d12+3 phy",
   "burden": "Two-Handed",
   "feature": {
    "nome": "Heavy",
    "texto": "−1 to Evasion"
   },
   "magica": false
  },
  {
   "nome": "Dagger",
   "trait": "Finesse",
   "range": "Melee",
   "dano": "d8+1 phy",
   "burden": "One-Handed",
   "feature": null,
   "magica": false
  },
  {
   "nome": "Quarterstaff",
   "trait": "Instinct",
   "range": "Melee",
   "dano": "d10+3 phy",
   "burden": "Two-Handed",
   "feature": null,
   "magica": false
  },
  {
   "nome": "Cutlass",
   "trait": "Presence",
   "range": "Melee",
   "dano": "d8+1 phy",
   "burden": "One-Handed",
   "feature": null,
   "magica": false
  },
  {
   "nome": "Rapier",
   "trait": "Presence",
   "range": "Melee",
   "dano": "d8 phy",
   "burden": "One-Handed",
   "feature": {
    "nome": "Quick",
    "texto": "When you make an attack, you can mark a Stress to target another creature within range."
   },
   "magica": false
  },
  {
   "nome": "Scimitar",
   "trait": "Presence",
   "range": "Melee",
   "dano": "d8+1 phy",
   "burden": "One-Handed",
   "feature": null,
   "magica": false
  },
  {
   "nome": "Twisted Dagger",
   "trait": "Knowledge",
   "range": "Melee",
   "dano": "d8 phy",
   "burden": "One-Handed",
   "feature": {
    "nome": "Piercing",
    "texto": "Damage dealt with this weapon treats the target’s Major threshold as having a −2 penalty."
   },
   "magica": false
  },
  {
   "nome": "Halberd",
   "trait": "Strength",
   "range": "Very Close",
   "dano": "d10+2 phy",
   "burden": "Two-Handed",
   "feature": {
    "nome": "Cumbersome",
    "texto": "−1 to Finesse"
   },
   "magica": false
  },
  {
   "nome": "Spear",
   "trait": "Finesse",
   "range": "Very Close",
   "dano": "d8+3 phy",
   "burden": "Two-Handed",
   "feature": null,
   "magica": false
  },
  {
   "nome": "Whipsword",
   "trait": "Finesse",
   "range": "Very Close",
   "dano": "d8 phy",
   "burden": "One-Handed",
   "feature": {
    "nome": "Versatile",
    "texto": "This weapon can also be used with these statistics—Finesse, Melee, d10."
   },
   "magica": false
  },
  {
   "nome": "Rope Dart",
   "trait": "Instinct",
   "range": "Close",
   "dano": "d6+1 phy",
   "burden": "Two-Handed",
   "feature": null,
   "magica": false
  },
  {
   "nome": "Shortbow",
   "trait": "Agility",
   "range": "Far",
   "dano": "d6+3 phy",
   "burden": "Two-Handed",
   "feature": null,
   "magica": false
  },
  {
   "nome": "Crossbow",
   "trait": "Finesse",
   "range": "Far",
   "dano": "d6+1 phy",
   "burden": "One-Handed",
   "feature": null,
   "magica": false
  },
  {
   "nome": "Longbow",
   "trait": "Agility",
   "range": "Very Far",
   "dano": "d8+3 phy",
   "burden": "Two-Handed",
   "feature": {
    "nome": "Cumbersome",
    "texto": "−1 to Finesse"
   },
   "magica": false
  },
  {
   "nome": "Arcane Gauntlets",
   "trait": "Strength",
   "range": "Melee",
   "dano": "d10+3 mag",
   "burden": "Two-Handed",
   "feature": null,
   "magica": true
  },
  {
   "nome": "Brightsword",
   "trait": "Strength",
   "range": "Melee",
   "dano": "d10+3 mag",
   "burden": "Two-Handed",
   "feature": null,
   "magica": true
  },
  {
   "nome": "Hallowed Axe",
   "trait": "Strength",
   "range": "Melee",
   "dano": "d8+1 mag",
   "burden": "One-Handed",
   "feature": null,
   "magica": true
  },
  {
   "nome": "Shadowblade",
   "trait": "Presence",
   "range": "Melee",
   "dano": "d8 phy/mag",
   "burden": "One-Handed",
   "feature": {
    "nome": "Otherworldly",
    "texto": "On a successful attack, you can deal physical or magic damage."
   },
   "magica": true
  },
  {
   "nome": "Glowing Rings",
   "trait": "Agility",
   "range": "Very Close",
   "dano": "d10+2 mag",
   "burden": "Two-Handed",
   "feature": null,
   "magica": true
  },
  {
   "nome": "Hand Runes",
   "trait": "Instinct",
   "range": "Very Close",
   "dano": "d10 mag",
   "burden": "One-Handed",
   "feature": null,
   "magica": true
  },
  {
   "nome": "Enchanted Chakram",
   "trait": "Finesse",
   "range": "Close",
   "dano": "d6+1 mag",
   "burden": "One-Handed",
   "feature": {
    "nome": "Ricochet",
    "texto": "When you throw this weapon, it returns to your hand. When you make an attack, you can mark a Stress to target another creature within Very Close range of the first target with that attack."
   },
   "magica": true
  },
  {
   "nome": "Returning Blade",
   "trait": "Finesse",
   "range": "Close",
   "dano": "d8 mag",
   "burden": "One-Handed",
   "feature": {
    "nome": "Returning",
    "texto": "When this weapon is thrown within its range, it appears in your hand immediately after the attack."
   },
   "magica": true
  },
  {
   "nome": "Casting Dagger",
   "trait": "Instinct",
   "range": "Close",
   "dano": "d6 mag",
   "burden": "One-Handed",
   "feature": {
    "nome": "Versatile",
    "texto": "This weapon can also be used with these statistics—Instinct, Melee, d8."
   },
   "magica": true
  },
  {
   "nome": "Shortstaff",
   "trait": "Instinct",
   "range": "Close",
   "dano": "d8+1 mag",
   "burden": "One-Handed",
   "feature": null,
   "magica": true
  },
  {
   "nome": "Dualstaff",
   "trait": "Instinct",
   "range": "Far",
   "dano": "d6+3 mag",
   "burden": "Two-Handed",
   "feature": null,
   "magica": true
  },
  {
   "nome": "Scepter",
   "trait": "Presence",
   "range": "Far",
   "dano": "d6 mag",
   "burden": "Two-Handed",
   "feature": {
    "nome": "Versatile",
    "texto": "This weapon can also be used with these statistics—Presence, Melee, d8."
   },
   "magica": true
  },
  {
   "nome": "Runelock Pistol",
   "trait": "Knowledge",
   "range": "Far",
   "dano": "d6+3 mag",
   "burden": "One-Handed",
   "feature": {
    "nome": "Reloading",
    "texto": "After you make an attack, roll a d6. On a result of 1, you must mark a Stress to reload this weapon before you can fire it again."
   },
   "magica": true
  },
  {
   "nome": "Wand",
   "trait": "Knowledge",
   "range": "Far",
   "dano": "d6+1 mag",
   "burden": "One-Handed",
   "feature": null,
   "magica": true
  },
  {
   "nome": "Arcane Rifle",
   "trait": "Agility",
   "range": "Very Far",
   "dano": "d10+3 mag",
   "burden": "Two-Handed",
   "feature": {
    "nome": "Aimed",
    "texto": "Your attack has disadvantage if the target is within Very Close range of you or within Melee range of one of your allies. You can mark a Stress to ignore this penalty."
   },
   "magica": true
  },
  {
   "nome": "Greatstaff",
   "trait": "Knowledge",
   "range": "Very Far",
   "dano": "d6 mag",
   "burden": "Two-Handed",
   "feature": {
    "nome": "Powerful",
    "texto": "On a successful attack, roll an additional damage die and discard the lowest result."
   },
   "magica": true
  },
  {
   "nome": "Light-Frame Wheelchair",
   "trait": "Agility",
   "range": "Melee",
   "dano": "d8 phy",
   "burden": "One-Handed",
   "feature": {
    "nome": "Quick",
    "texto": "When you make an attack, you can mark a Stress to target another creature within range."
   },
   "magica": false,
   "cadeira": true
  },
  {
   "nome": "Heavy-Frame Wheelchair",
   "trait": "Strength",
   "range": "Melee",
   "dano": "d12+3 phy",
   "burden": "Two-Handed",
   "feature": {
    "nome": "Heavy",
    "texto": "−1 to Evasion"
   },
   "magica": false,
   "cadeira": true
  },
  {
   "nome": "Arcane-Frame Wheelchair",
   "trait": "Spellcast",
   "range": "Far",
   "dano": "d6 mag",
   "burden": "One-Handed",
   "feature": {
    "nome": "Reliable",
    "texto": "+1 to attack rolls"
   },
   "magica": true,
   "cadeira": true
  }
 ],
 "armasSecundarias": [
  {
   "nome": "Hatchet",
   "trait": "Agility",
   "range": "Melee",
   "dano": "d8 phy",
   "burden": "One-Handed",
   "feature": {
    "nome": "Follow-Up",
    "texto": "On a successful attack with your primary weapon within Melee range, you can mark a Stress to gain a +1 bonus to your Proficiency for this attack."
   }
  },
  {
   "nome": "Shortsword",
   "trait": "Agility",
   "range": "Melee",
   "dano": "d8 phy",
   "burden": "One-Handed",
   "feature": {
    "nome": "Paired",
    "texto": "+2 to primary weapon damage to targets within Melee range"
   }
  },
  {
   "nome": "Offhand Brass Knuckles",
   "trait": "Strength",
   "range": "Melee",
   "dano": "d8 phy",
   "burden": "One-Handed",
   "feature": {
    "nome": "Paired",
    "texto": "+2 to primary weapon damage to targets within Melee range"
   }
  },
  {
   "nome": "Round Shield",
   "trait": "Strength",
   "range": "Melee",
   "dano": "d4 phy",
   "burden": "One-Handed",
   "feature": {
    "nome": "Protective",
    "texto": "+1 to Armor Score"
   }
  },
  {
   "nome": "Tower Shield",
   "trait": "Strength",
   "range": "Melee",
   "dano": "d6 phy",
   "burden": "One-Handed",
   "feature": {
    "nome": "Barrier",
    "texto": "+2 to Armor Score; −1 to Evasion"
   }
  },
  {
   "nome": "Small Dagger",
   "trait": "Finesse",
   "range": "Melee",
   "dano": "d8 phy",
   "burden": "One-Handed",
   "feature": {
    "nome": "Paired",
    "texto": "+2 to primary weapon damage to targets within Melee range"
   }
  },
  {
   "nome": "Throwing Knives",
   "trait": "Finesse",
   "range": "Melee",
   "dano": "d8 phy",
   "burden": "One-Handed",
   "feature": {
    "nome": "Stockpiled",
    "texto": "You can throw this weapon within Close range by making an attack roll using Finesse. You don’t have to retrieve it, as you always have another on hand."
   }
  },
  {
   "nome": "Fighting Cloak",
   "trait": "Presence",
   "range": "Melee",
   "dano": "d4 phy",
   "burden": "One-Handed",
   "feature": {
    "nome": "Padded",
    "texto": "+2 to damage thresholds"
   }
  },
  {
   "nome": "Rune Shield",
   "trait": "Knowledge",
   "range": "Melee",
   "dano": "d4 mag",
   "burden": "One-Handed",
   "feature": {
    "nome": "Protective",
    "texto": "+1 to Armor Score"
   }
  },
  {
   "nome": "Focus Runes",
   "trait": "Instinct",
   "range": "Very Close",
   "dano": "d6 mag",
   "burden": "One-Handed",
   "feature": {
    "nome": "Focused",
    "texto": "+1 to primary weapon damage to targets within Very Close range"
   }
  },
  {
   "nome": "Whip",
   "trait": "Presence",
   "range": "Very Close",
   "dano": "d6 phy",
   "burden": "One-Handed",
   "feature": {
    "nome": "Startling",
    "texto": "Mark a Stress to crack the whip and force all adversaries within Melee range back to Close range."
   }
  },
  {
   "nome": "Grappler",
   "trait": "Finesse",
   "range": "Close",
   "dano": "d6 phy",
   "burden": "One-Handed",
   "feature": {
    "nome": "Hooked",
    "texto": "On a successful attack, you can pull the target into Melee range."
   }
  },
  {
   "nome": "Hand Crossbow",
   "trait": "Finesse",
   "range": "Far",
   "dano": "d6+1 phy",
   "burden": "One-Handed",
   "feature": null
  }
 ],
 "armaduras": [
  {
   "nome": "Mage Robes",
   "limiares": "4/10",
   "score": 2,
   "feature": {
    "nome": "Enchanted",
    "texto": "Gain a bonus to your damage thresholds equal to your Spellcast trait."
   }
  },
  {
   "nome": "Gambeson Armor",
   "limiares": "5/11",
   "score": 3,
   "feature": {
    "nome": "Flexible",
    "texto": "+1 to Evasion"
   }
  },
  {
   "nome": "Brigandine Armor",
   "limiares": "6/12",
   "score": 3,
   "feature": {
    "nome": "Lined",
    "texto": "Mark a Stress to negate Minor damage."
   }
  },
  {
   "nome": "Leather Armor",
   "limiares": "6/13",
   "score": 3,
   "feature": null
  },
  {
   "nome": "Scale Mail Armor",
   "limiares": "7/14",
   "score": 3,
   "feature": {
    "nome": "Cumbersome",
    "texto": "−1 to Finesse"
   }
  },
  {
   "nome": "Chainmail Armor",
   "limiares": "7/15",
   "score": 4,
   "feature": {
    "nome": "Heavy",
    "texto": "−1 to Evasion"
   }
  },
  {
   "nome": "Banded Armor",
   "limiares": "8/16",
   "score": 4,
   "feature": {
    "nome": "Bulky",
    "texto": "−1 to Evasion; when you take Severe damage, you must mark a Stress."
   }
  },
  {
   "nome": "Full Plate Armor",
   "limiares": "8/17",
   "score": 4,
   "feature": {
    "nome": "Very Heavy",
    "texto": "−2 to Evasion; −1 to Agility"
   }
  }
 ],
 "pocoes": [
  {
   "nome": "Minor Health Potion",
   "efeito": "clear 1d4 Hit Points",
   "ducado": "Holy spring water"
  },
  {
   "nome": "Minor Stamina Potion",
   "efeito": "clear 1d4 Stress",
   "ducado": "Monastery brandy"
  }
 ],
 "beastforms": [
  {
   "nome": "Agile Scout",
   "exemplos": "Fox, Mouse, Weasel, etc.",
   "traco": "Agility",
   "bonus": 1,
   "evasion": 2,
   "alcance": "Melee",
   "tracoAtaque": "Agility",
   "dano": "d4 phy",
   "vantagem": "deceive, locate, sneak",
   "features": [
    {
     "nome": "Agile",
     "texto": "Your movement is silent, and you can spend a Hope to move up to Far range without rolling."
    },
    {
     "nome": "Fragile",
     "texto": "When you take Major or greater damage, you drop out of Beastform."
    }
   ]
  },
  {
   "nome": "Household Friend",
   "exemplos": "Cat, Dog, Rabbit, etc.",
   "traco": "Instinct",
   "bonus": 1,
   "evasion": 2,
   "alcance": "Melee",
   "tracoAtaque": "Instinct",
   "dano": "d6 phy",
   "vantagem": "climb, locate, protect",
   "features": [
    {
     "nome": "Companion",
     "texto": "When you Help an Ally, you can roll a d8 as your advantage die."
    },
    {
     "nome": "Fragile",
     "texto": "When you take Major or greater damage, you drop out of Beastform."
    }
   ]
  },
  {
   "nome": "Nimble Grazer",
   "exemplos": "Deer, Gazelle, Goat, etc.",
   "traco": "Agility",
   "bonus": 1,
   "evasion": 3,
   "alcance": "Melee",
   "tracoAtaque": "Agility",
   "dano": "d6 phy",
   "vantagem": "leap, sneak, sprint",
   "features": [
    {
     "nome": "Elusive Prey",
     "texto": "When an attack roll against you would succeed, you can mark a Stress and roll a d4. Add the result to your Evasion against this attack."
    },
    {
     "nome": "Fragile",
     "texto": "When you take Major or greater damage, you drop out of Beastform."
    }
   ]
  },
  {
   "nome": "Pack Predator",
   "exemplos": "Coyote, Hyena, Wolf, etc.",
   "traco": "Strength",
   "bonus": 2,
   "evasion": 1,
   "alcance": "Melee",
   "tracoAtaque": "Strength",
   "dano": "d8+2 phy",
   "vantagem": "attack, sprint, track",
   "features": [
    {
     "nome": "Hobbling Strike",
     "texto": "When you succeed on an attack against a target within Melee range, you can mark a Stress to make the target temporarily Vulnerable."
    },
    {
     "nome": "Pack Hunting",
     "texto": "When you succeed on an attack against the same target as an ally who acts immediately before you, add a d8 to your damage roll."
    }
   ]
  },
  {
   "nome": "Aquatic Scout",
   "exemplos": "Eel, Fish, Octopus, etc.",
   "traco": "Agility",
   "bonus": 1,
   "evasion": 2,
   "alcance": "Melee",
   "tracoAtaque": "Agility",
   "dano": "d4 phy",
   "vantagem": "navigate, sneak, swim",
   "features": [
    {
     "nome": "Aquatic",
     "texto": "You can breathe and move naturally underwater."
    },
    {
     "nome": "Fragile",
     "texto": "When you take Major or greater damage, you drop out of Beastform."
    }
   ]
  },
  {
   "nome": "Stalking Arachnid",
   "exemplos": "Tarantula, Wolf Spider, etc.",
   "traco": "Finesse",
   "bonus": 1,
   "evasion": 2,
   "alcance": "Melee",
   "tracoAtaque": "Finesse",
   "dano": "d6+1 phy",
   "vantagem": "attack, climb, sneak",
   "features": [
    {
     "nome": "Venomous Bite",
     "texto": "When you succeed on an attack against a target within Melee range, the target becomes temporarily Poisoned. A Poisoned creature takes 1d10 direct physical damage each time they act."
    },
    {
     "nome": "Webslinger",
     "texto": "You can create a strong web material useful for both adventuring and battle. The web is resilient enough to support one creature. You can temporarily Restrain a target within Close range by succeeding on a Finesse Roll against them."
    }
   ]
  }
 ],
 "stances": {
  "regras": [
   {
    "nome": "Focus",
    "texto": "Focus represents your character’s poise, clarity, and control. Once per rest during a moment of calm, you can clear your mind and refocus your martial instincts. Clear your Focus track, then roll a number of d6s equal to your Instinct and gain Focus equal to the highest result rolled. You can hold a maximum of 6 Focus."
   },
   {
    "nome": "Shifting into Stances",
    "texto": "You can spend a Focus to shift into a martial stance and gain its effects. You can shift only into stances you’ve marked as known. When you shift into a stance, it’s considered your active stance until you drop out of it. You can’t shift into or have more than one active stance at a time. Until you shift into a stance, you are not considered to be in a stance or to have an active stance."
   },
   {
    "nome": "Dropping out of Stances",
    "texto": "If you are already in a stance when you shift into a different stance, you automatically drop out of the previously active stance. You also drop out of your active stance when you take Severe damage or mark your last Hit Point. Otherwise, you drop out of your active stance at the end of the scene. When you drop out of a stance, you lose any ongoing benefits it provides."
   }
  ],
  "tier1": [
   {
    "nome": "Favored",
    "texto": "Gain a bonus to damage rolls equal to a trait of your choice."
   },
   {
    "nome": "Invigorating",
    "texto": "On a successful attack, roll a d4. On a result of 4, gain a Focus."
   },
   {
    "nome": "Quick",
    "texto": "When you make an attack, you can spend a Focus or mark a Stress to target another creature within range with that attack."
   },
   {
    "nome": "Reliable",
    "texto": "Gain a +1 bonus to your attack rolls."
   }
  ]
 },
 "companheiro": {
  "evasion": 10,
  "dano": "d6",
  "alcance": "Melee",
  "exemplos": [
   "Bold Distraction",
   "Expert Climber",
   "Fetch",
   "Friendly",
   "Guardian of the Forest",
   "Horrifying",
   "Intimidating",
   "Loyal Until the End",
   "Navigation",
   "Nimble",
   "Nobody Left Behind",
   "On High Alert",
   "Protective",
   "Royal Companion",
   "Scout",
   "Service Animal",
   "Trusted Mount",
   "Vigilant",
   "We Always Find Them",
   "You Can’t Hit What You Can’t Find"
  ],
  "stress": "• When your companion would take any amount of damage, they mark a Stress. When they mark their last Stress, they drop out of the scene (by hiding, fleeing, or a similar action). They remain unavailable until the start of your next long rest, where they return with 1 Stress cleared.\n• When you choose a downtime move that clears Stress on yourself, your companion clears an equal number of Stress.",
  "regras": [
   {
    "nome": "Using Spellcast Rolls, Hope, and Experiences",
    "texto": "Make a Spellcast Roll to connect with your companion and command them to take action. Spend a Hope to add an applicable Companion Experience to the roll. On a success with Hope, if your next action builds on their success, you gain advantage on the roll."
   },
   {
    "nome": "Attacking with Your Companion",
    "texto": "When you command your companion to attack, they gain any benefits that would normally only apply to you (such as the effects of “Ranger’s Focus”). On a success, their damage roll uses your Proficiency and their damage die."
   },
   {
    "nome": "Taking Damage as Stress",
    "texto": "• When your companion would take any amount of damage, they mark a Stress. When they mark their last Stress, they drop out of the scene (by hiding, fleeing, or a similar action). They remain unavailable until the start of your next long rest, where they return with 1 Stress cleared.\n• When you choose a downtime move that clears Stress on yourself, your companion clears an equal number of Stress."
   }
  ]
 },
 "dominios": [
  {
   "nome": "Arcana",
   "icone": "../img/dominios/arcana.png"
  },
  {
   "nome": "Blade",
   "icone": "../img/dominios/blade.png"
  },
  {
   "nome": "Blood",
   "icone": "../img/dominios/blood.png"
  },
  {
   "nome": "Bone",
   "icone": "../img/dominios/bone.png"
  },
  {
   "nome": "Codex",
   "icone": "../img/dominios/codex.png"
  },
  {
   "nome": "Dread",
   "icone": "../img/dominios/dread.png"
  },
  {
   "nome": "Grace",
   "icone": "../img/dominios/grace.png"
  },
  {
   "nome": "Midnight",
   "icone": "../img/dominios/midnight.png"
  },
  {
   "nome": "Sage",
   "icone": "../img/dominios/sage.png"
  },
  {
   "nome": "Splendor",
   "icone": "../img/dominios/splendor.png"
  },
  {
   "nome": "Valor",
   "icone": "../img/dominios/valor.png"
  }
 ],
 "ducado": {
  "grupos": [
   {
    "grupo": "Trades",
    "itens": [
     {
      "nome": "Muleteer",
      "ajuda": "mules and loads, roads, prices, inns"
     },
     {
      "nome": "Minstrel",
      "ajuda": "performing, distracting a crowd, knowing songs and news"
     },
     {
      "nome": "Huntsman",
      "ajuda": "following tracks, hunting, setting and disarming traps"
     },
     {
      "nome": "Copyist",
      "ajuda": "reading and writing, recognizing handwriting, seals and documents"
     },
     {
      "nome": "Stonemason",
      "ajuda": "working stone, seeing where a wall will give way"
     },
     {
      "nome": "Blacksmith",
      "ajuda": "repairing and appraising weapons and armor"
     },
     {
      "nome": "Douro boatman",
      "ajuda": "boats, currents, crossing rivers"
     },
     {
      "nome": "Ribeira fisherman",
      "ajuda": "the sea, knots, swimming, the dockside people"
     },
     {
      "nome": "Dockhand",
      "ajuda": "lifting, pushing, bearing weight"
     },
     {
      "nome": "Mountain shepherd",
      "ajuda": "livestock, weather, mountain paths, wolves"
     },
     {
      "nome": "Salt worker",
      "ajuda": "the coast, the tides, enduring sun and hard work"
     },
     {
      "nome": "Miner",
      "ajuda": "tunnels, shoring, rock, darkness"
     },
     {
      "nome": "Charcoal burner",
      "ajuda": "the woods, fire, enduring smoke and heat"
     },
     {
      "nome": "Folk healer",
      "ajuda": "healing with herbs and prayers, the evil eye, superstitions"
     },
     {
      "nome": "Apothecary",
      "ajuda": "remedies and poisons, identifying what someone drank"
     },
     {
      "nome": "Squire",
      "ajuda": "horses, weapons, court etiquette"
     },
     {
      "nome": "Smuggler",
      "ajuda": "hiding things, bribery, hidden paths"
     },
     {
      "nome": "Border soldier",
      "ajuda": "keeping watch, holding the line, spotting a raid in time"
     },
     {
      "nome": "Fairground brawler",
      "ajuda": "fighting with your fists, taking a beating, betting"
     },
     {
      "nome": "Former hangman",
      "ajuda": "intimidating, knots and ropes, knowing where it hurts"
     }
    ]
   },
   {
    "grupo": "Lore",
    "itens": [
     {
      "nome": "Legends of my homeland",
      "ajuda": "recognizing creatures and remembering how they're defeated"
     },
     {
      "nome": "Church Latin",
      "ajuda": "reading documents, talking with clergy, masses and prayers"
     },
     {
      "nome": "Speaks Arabic",
      "ajuda": "bargaining and talking with Moors and Mozarabs"
     },
     {
      "nome": "Law of the Goths",
      "ajuda": "courts, contracts, rights and penalties (the law used in the Ducado)"
     },
     {
      "nome": "Herbs and remedies",
      "ajuda": "healing, recognizing plants and poisons"
     },
     {
      "nome": "Relics and saints",
      "ajuda": "telling a fake relic apart, knowing about saints and pilgrimages"
     },
     {
      "nome": "Ways of the Ducado",
      "ajuda": "who rules where, noble families, etiquette"
     },
     {
      "nome": "Merchant's reckoning",
      "ajuda": "prices, coins, fraud"
     },
     {
      "nome": "Stars and tides",
      "ajuda": "finding your way, predicting the weather"
     },
     {
      "nome": "Roads to Santiago",
      "ajuda": "pilgrims, hostels, the northern routes"
     }
    ]
   },
   {
    "grupo": "Lands you know like the back of your hand",
    "itens": [
     {
      "nome": "Knows the Gerês",
      "ajuda": ""
     },
     {
      "nome": "Alleys of Portucale",
      "ajuda": ""
     },
     {
      "nome": "The Douro riverside",
      "ajuda": ""
     },
     {
      "nome": "The Serra da Estrela",
      "ajuda": ""
     },
     {
      "nome": "The Mondego marshes",
      "ajuda": ""
     },
     {
      "nome": "The Coimbra border",
      "ajuda": ""
     }
    ]
   },
   {
    "grupo": "Temperament",
    "itens": [
     {
      "nome": "Stubborn as a mule",
      "ajuda": ""
     },
     {
      "nome": "Sharp tongue",
      "ajuda": ""
     },
     {
      "nome": "Smooth talker",
      "ajuda": ""
     },
     {
      "nome": "Born suspicious",
      "ajuda": ""
     },
     {
      "nome": "Everybody's friend",
      "ajuda": ""
     },
     {
      "nome": "Light fingers",
      "ajuda": ""
     },
     {
      "nome": "Cool-headed",
      "ajuda": ""
     },
     {
      "nome": "Angel face",
      "ajuda": ""
     }
    ]
   },
   {
    "grupo": "Sayings",
    "itens": [
     {
      "nome": "Slow and steady goes far",
      "ajuda": ""
     },
     {
      "nome": "I leave no one behind",
      "ajuda": ""
     },
     {
      "nome": "Who goes to sea prepares on land",
      "ajuda": ""
     },
     {
      "nome": "Nothing ventured, nothing gained",
      "ajuda": ""
     },
     {
      "nome": "A word given is never taken back",
      "ajuda": ""
     },
     {
      "nome": "In the land of the blind, the one-eyed man is king",
      "ajuda": ""
     }
    ]
   }
  ],
  "sugestoes": {
   "Highborne": [
    "Ways of the Ducado",
    "Squire"
   ],
   "Loreborne": [
    "Church Latin",
    "Copyist"
   ],
   "Orderborne": [
    "Relics and saints",
    "A word given is never taken back"
   ],
   "Hearthborne": [
    "Everybody's friend",
    "Ways of the Ducado"
   ],
   "Ridgeborne": [
    "Mountain shepherd",
    "Knows the Gerês"
   ],
   "Frostborne": [
    "Mountain shepherd",
    "The Serra da Estrela"
   ],
   "Wildborne": [
    "Charcoal burner",
    "Legends of my homeland"
   ],
   "Seaborne": [
    "Ribeira fisherman",
    "Stars and tides"
   ],
   "Duneborne": [
    "Salt worker",
    "Merchant's reckoning"
   ],
   "Underborne": [
    "Miner",
    "Stonemason"
   ],
   "Wanderborne": [
    "Muleteer",
    "Roads to Santiago"
   ],
   "Slyborne": [
    "Smuggler",
    "Light fingers"
   ],
   "Warborne": [
    "Border soldier",
    "Cool-headed"
   ],
   "Freeborne": [
    "Speaks Arabic",
    "Nothing ventured, nothing gained"
   ],
   "Reborne": [
    "Speaks Arabic",
    "Born suspicious"
   ],
   "Bard": [
    "Minstrel",
    "Sharp tongue"
   ],
   "Druid": [
    "Legends of my homeland",
    "Herbs and remedies"
   ],
   "Guardian": [
    "Squire",
    "I leave no one behind"
   ],
   "Ranger": [
    "Huntsman",
    "Knows the Gerês"
   ],
   "Rogue": [
    "Light fingers",
    "Smuggler"
   ],
   "Seraph": [
    "Relics and saints",
    "Church Latin"
   ],
   "Sorcerer": [
    "Angel face",
    "Born suspicious"
   ],
   "Warrior": [
    "Border soldier",
    "Fairground brawler"
   ],
   "Wizard": [
    "Copyist",
    "Stars and tides"
   ],
   "Assassin": [
    "Former hangman",
    "Apothecary"
   ],
   "Brawler": [
    "Fairground brawler",
    "Dockhand"
   ],
   "Warlock": [
    "Legends of my homeland",
    "Sharp tongue"
   ],
   "Witch": [
    "Folk healer",
    "Herbs and remedies"
   ],
   "Blood Hunter": [
    "Legends of my homeland",
    "Huntsman"
   ]
  },
  "ligacoesDucado": [
   "Who in the company did you meet first, and where?",
   "Who in the company do you owe your life to, or a favor you haven't repaid yet?",
   "Who do you always argue with about faith, magic or money?",
   "Who in the company keeps a secret of yours?"
  ],
  "companheiro": "(Beastbound subclass only; two Experiences at +2 for the animal): a herding dog with Guarding the flock and Scenting wolves; a falcon with Hunting from above and Seeing far."
 }
};
