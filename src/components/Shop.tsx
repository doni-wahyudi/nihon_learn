import React from 'react';
import { useGame } from '../context/GameContext';
import './Shop.css';

interface ShopItem {
  id: string;
  name: string;
  desc: string;
  price: number;
  icon: string;
  type: 'cosmetic' | 'potion' | 'freeze';
}

const SHOP_ITEMS: ShopItem[] = [
  // Cosmetics
  {
    id: 'visor',
    name: 'Cyber Visor',
    desc: 'Kacamata visor cyberpunk menyala. Avatar Kitsune milikmu akan tampil ekstra futuristik di halaman belajar.',
    price: 400,
    icon: '🕶️',
    type: 'cosmetic'
  },
  {
    id: 'crown',
    name: 'Shogun Gold Crown',
    desc: 'Mahkota emas kehormatan bergaya Shogun. Menandakan pencapaian belajar tertinggi pemula.',
    price: 800,
    icon: '👑',
    type: 'cosmetic'
  },
  // Consumables
  {
    id: 'potion',
    name: 'HP Potion',
    desc: 'Ramuan penyembuh instan. Pulihkan 50 HP Anda saat bertarung di Kanji Boss Fight agar terhindar dari kekalahan.',
    price: 150,
    icon: '🧪',
    type: 'potion'
  },
  {
    id: 'freeze',
    name: 'Time Freeze',
    desc: 'Pembeku jam pasir. Menambahkan durasi +10 detik ekstra di game kecepatan Kana Neon Runner.',
    price: 200,
    icon: '⌛',
    type: 'freeze'
  }
];

export const Shop: React.FC = () => {
  const {
    coins,
    unlockedCosmetics,
    equippedCosmetic,
    potions,
    timeFreezes,
    buyItem,
    equipCosmetic
  } = useGame();

  const handleBuy = (item: ShopItem) => {
    const success = buyItem(item.id, item.price, item.type);
    if (!success) {
      alert('Neon Yen (NY) Anda tidak mencukupi untuk membeli item ini! Selesaikan lebih banyak tantangan bahasa Jepang N5 dahulu.');
    }
  };

  const handleEquipToggle = (id: string) => {
    if (equippedCosmetic === id) {
      equipCosmetic(null); // Unequip
    } else {
      equipCosmetic(id); // Equip
    }
  };

  const cosmetics = SHOP_ITEMS.filter(item => item.type === 'cosmetic');
  const consumables = SHOP_ITEMS.filter(item => item.type !== 'cosmetic');

  return (
    <div className="shop-container">
      {/* Header Arcade shop banner */}
      <header className="shop-header-banner">
        <span style={{ fontSize: '3rem' }}>🛍️</span>
        <h1 className="shop-title">Neo-Akihabara Bazaar</h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0.25rem auto' }}>
          Belanjakan Neon Yen (NY) hasil belajarmu di sini. Dapatkan ramuan tempur taktis untuk mempermudah kuis atau kustomisasi penampilan Kitsune pemandumu!
        </p>
        <div className="shop-wallet">
          <span>SALDO:</span>
          <span>🪙 {coins} NY</span>
        </div>
      </header>

      {/* Accessories Section */}
      <section>
        <div className="shop-section-title">
          <span>Kustomisasi Avatar Kitsune (Aksesori)</span>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>KOLEKSI PERMANEN</span>
        </div>
        <div className="shop-grid">
          {cosmetics.map((item) => {
            const isOwned = unlockedCosmetics.includes(item.id);
            const isEquipped = equippedCosmetic === item.id;
            const canAfford = coins >= item.price;

            return (
              <div key={item.id} className="card-premium shop-item-card">
                <div>
                  <div className="shop-item-icon-wrapper">
                    {item.icon}
                  </div>
                  <div className="shop-item-details">
                    <div className="shop-item-name">{item.name}</div>
                    <p className="shop-item-desc">{item.desc}</p>
                  </div>
                </div>

                <div>
                  {!isOwned ? (
                    <button
                      className="btn-buy-action btn-buy"
                      disabled={!canAfford}
                      onClick={() => handleBuy(item)}
                    >
                      <span>Beli — 🪙 {item.price} NY</span>
                    </button>
                  ) : isEquipped ? (
                    <button
                      className="btn-buy-action btn-active-equipped"
                      onClick={() => handleEquipToggle(item.id)}
                    >
                      <span>EQUIPPED</span>
                    </button>
                  ) : (
                    <button
                      className="btn-buy-action btn-equip"
                      onClick={() => handleEquipToggle(item.id)}
                    >
                      <span>PAKAI AKSESORI</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Consumables Section */}
      <section>
        <div className="shop-section-title">
          <span>Ramuan Tempur & Pendukung Game (Power-Ups)</span>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>AMUNISI HABIS PAKAI</span>
        </div>
        <div className="shop-grid">
          {consumables.map((item) => {
            const canAfford = coins >= item.price;
            const currentStock = item.id === 'potion' ? potions : timeFreezes;

            return (
              <div key={item.id} className="card-premium shop-item-card">
                <div>
                  <div className="shop-item-icon-wrapper" style={{ borderColor: 'rgba(57, 255, 20, 0.15)' }}>
                    {item.icon}
                  </div>
                  <div className="shop-item-details">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="shop-item-name">{item.name}</span>
                      <span className="consumable-inventory-tag">Stok: {currentStock}x</span>
                    </div>
                    <p className="shop-item-desc">{item.desc}</p>
                  </div>
                </div>

                <div>
                  <button
                    className="btn-buy-action btn-buy"
                    disabled={!canAfford}
                    onClick={() => handleBuy(item)}
                    style={{ background: 'linear-gradient(90deg, var(--color-success), var(--color-primary))', color: 'var(--bg-primary)' }}
                  >
                    <span>Beli — 🪙 {item.price} NY</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
export default Shop;
