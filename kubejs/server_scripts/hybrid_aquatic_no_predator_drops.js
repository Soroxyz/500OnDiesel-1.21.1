// Prevents Hybrid Aquatic (and vanilla) fish killed by non-player predators from dropping items
const $LivingDropsEvent = Java.loadClass('net.neoforged.neoforge.event.entity.living.LivingDropsEvent');

const VANILLA_FISH = new Set([
  'minecraft:cod',
  'minecraft:salmon',
  'minecraft:tropical_fish',
  'minecraft:pufferfish',
  'minecraft:tadpole'
]);

NativeEvents.onEvent($LivingDropsEvent, event => {
  const victim = event.entity;
  if (!victim) return;

  const typeId = String(victim.type);
  const isFish = typeId.startsWith('hybrid_aquatic:') || VANILLA_FISH.has(typeId);
  if (!isFish) return;

  const source = event.source;
  if (!source) return;

  const killer = source.actual || source.immediate;
  // Only suppress drops when killed by another mob (not a player)
  if (killer && !killer.isPlayer()) {
    event.drops.clear();
  }
});
