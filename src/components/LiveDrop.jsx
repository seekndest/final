import { useState, useEffect } from "react";


  const playerDrops = [
  { id: 1, nickname: "SkY_WaLkEr", skin: "AWP | Dragon Lore", wear: "Factory New", price: "$12,450", color: "red", ski: "awp.png" },
  { id: 2, nickname: "M1shka_CS", skin: "AK-47 | Slate", wear: "Field-Tested", price: "$2.50", color: "blue", ski: "AK.png" },
  { id: 3, nickname: "zLOy_Geniy", skin: "Karambit | Doppler", wear: "Minimal Wear", price: "$1,800", color: "gold", ski: "knife.png" },
  { id: 4, nickname: "Dark_Knight_88", skin: "M4A4 | Temukau", wear: "Factory New", price: "$160", color: "purple", ski: "m4.png" },
  { id: 5, nickname: "Panda_Gamer", skin: "Glock-18 | Gamma Doppler", wear: "Factory New", price: "$65", color: "purple", ski: "glock.png" },
  { id: 6, nickname: "S1mple_Junior", skin: "M4A1-S | Printstream", wear: "Field-Tested", price: "$240", color: "red", ski: "m4.png" },
  { id: 7, nickname: "Vanya_Global", skin: "USP-S | Kill Confirmed", wear: "Well-Worn", price: "$45", color: "purple", ski: "usp.png" },
  { id: 8, nickname: "NoMercy", skin: "Desert Eagle | Printstream", wear: "Minimal Wear", price: "$90", color: "purple", ski: "deagle.png" },
  { id: 9, nickname: "Cyber_Kotlet", skin: "Butterfly Knife | Tiger Tooth", wear: "Factory New", price: "$2,100", color: "gold", ski: "knife.png" },
  { id: 10, nickname: "Toxic_Player", skin: "AK-47 | Redline", wear: "Battle-Scarred", price: "$18", color: "blue", ski: "AK.png" },
  { id: 11, nickname: "Limon_TV", skin: "AWP | Asiimov", wear: "Field-Tested", price: "$130", color: "red", ski: "awp.png" },
  { id: 12, nickname: "Tvoi_Gospodin", skin: "Bayonet | Marble Fade", wear: "Factory New", price: "$950", color: "gold", ski: "knife.png" },
  { id: 13, nickname: "King_Of_Dust2", skin: "M4A4 | Howl", wear: "Minimal Wear", price: "$5,200", color: "red", ski: "m4.png" },
  { id: 14, nickname: "Zhora_Rofl", skin: "SSG 08 | Dragonfire", wear: "Factory New", price: "$25", color: "blue", ski: "awp.png" },
  { id: 15, nickname: "FlashBang_Fan", skin: "P90 | Shallow Grave", wear: "Field-Tested", price: "$3", color: "gray", ski: "p.png" },
  { id: 16, nickname: "Eagle_Eye", skin: "AWP | Graphite", wear: "Factory New", price: "$180", color: "purple", ski: "awp.png" },
  { id: 17, nickname: "Smoker_PRO", skin: "Glock-18 | Fade", wear: "Factory New", price: "$1,300", color: "red", ski: "glock.png" },
  { id: 18, nickname: "Hacker_V_Zakone", skin: "AK-47 | Vulcan", wear: "Minimal Wear", price: "$650", color: "red", ski: "AK.png" },
  { id: 19, nickname: "Borya_Britva", skin: "Navaja Knife | Case Hardened", wear: "Well-Worn", price: "$110", color: "gold", ski: "knife.png" },
  { id: 20, nickname: "Legendary_Eagle", skin: "USP-S | Orion", wear: "Factory New", price: "$50", color: "blue", ski: "usp.png" },
  { id: 21, nickname: "Rage_Quit_Now", skin: "M4A1-S | Blue Phosphor", wear: "Factory New", price: "$600", color: "red", ski: "m4.png" },
  { id: 22, nickname: "Shrek_2", skin: "Galil AR | Eco", wear: "Field-Tested", price: "$4", color: "gray", ski: "AK.png" },
  { id: 23, nickname: "Furious_Zeus", skin: "AWP | Medusa", wear: "Well-Worn", price: "$3,800", color: "red", ski: "awp.png" },
  { id: 24, nickname: "Turbo_Vitya", skin: "Talon Knife | Fade", wear: "Factory New", price: "$1,600", color: "gold", ski: "knife.png" },
  { id: 25, nickname: "Sniper_Elite", skin: "Desert Eagle | Blaze", wear: "Factory New", price: "$620", color: "red", ski: "deagle.png" },
  { id: 26, nickname: "Keksik_CS", skin: "AK-47 | Frontside Misty", wear: "Minimal Wear", price: "$35", color: "purple", ski: "AK.png" },
  { id: 27, nickname: "Vovka_Adidas", skin: "M4A4 | Neo-Noir", wear: "Field-Tested", price: "$22", color: "red", ski: "m4.png" },
  { id: 28, nickname: "Mad_Max_99", skin: "Butterfly Knife | Lore", wear: "Factory New", price: "$8,500", color: "gold", ski: "knife.png" },
  { id: 29, nickname: "Ice_Baby", skin: "AWP | Sun in Leo", wear: "Minimal Wear", price: "$15", color: "blue", ski: "awp.png" },
  { id: 30, nickname: "Last_Hero", skin: "M9 Bayonet | Doppler", wear: "Factory New", price: "$1,100", color: "gold", ski: "knife.png" }
];
  export default function LiveDrop() {
  const [drops, setDrops] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const randomDrop = PLAYER_DROPS[Math.floor(Math.random() * PLAYER_DROPS.length)];
      setDrops(prev => [ { ...randomDrop, uniqueId: Date.now() }, ...prev].slice(0, 14));
    }, 3000);

    return () => clearInterval(interval); //
  }, []);

  return (
    <aside className="random-loot-bar">
      <div id="random-loot" style={{ display: 'flex' }}>
        {drops.map((drop) => (
          <div key={drop.uniqueId} className="random-item-bar" style={{ backgroundColor: drop.color, minWidth: '120px', borderRight: '1px solid black' }}>
            <img src={`/images/${drop.ski}`} alt={drop.skin} style={{ width: '80px' }} />
            <p style={{ fontSize: '10px', color: 'white', textAlign: 'center' }}>{drop.skin}</p>
          </div>
        ))}
      </div>
    </aside>
  );
}