// Boosts fishing catches tagged #minecraft:fishes to 2-3 fish per reel-in
const $ItemFishedEvent = Java.loadClass('net.neoforged.neoforge.event.entity.player.ItemFishedEvent');

NativeEvents.onEvent($ItemFishedEvent, event => {
    const drops = event.drops;
    if (!drops || drops.isEmpty()) return;

    for (let i = 0; i < drops.size(); i++) {
        let stack = drops.get(i);
        if (!stack || stack.isEmpty()) continue;

        if (stack.hasTag('minecraft:fishes')) {
            let bonus = Math.random() < 0.35 ? 2 : 1; // 1 -> 2 (65%) or 3 (35%) fish
            stack.count = Math.min(stack.maxStackSize, stack.count + bonus);
        }
    }
});
