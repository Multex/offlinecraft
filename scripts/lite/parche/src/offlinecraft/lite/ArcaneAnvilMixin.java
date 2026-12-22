package offlinecraft.lite;

import java.util.stream.Stream;
import io.redspace.ironsspellbooks.api.spells.AbstractSpell;
import io.redspace.ironsspellbooks.jei.ArcaneAnvilJeiRecipe;
import net.minecraft.resources.ResourceLocation;
import net.minecraftforge.registries.ForgeRegistries;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfoReturnable;

/** Iron's Spells guarda en JEI cada espada con cada hechizo (428 MB con las armas del pack). Deja un solo ejemplo. */
@Mixin(targets = "io.redspace.ironsspellbooks.jei.ArcaneAnvilRecipeMaker", remap = false)
abstract class ArcaneAnvilMixin {
    @Inject(method = "getImbueRecipes", at = @At("HEAD"), cancellable = true)
    private static void offlinecraft$unEjemplo(CallbackInfoReturnable<Stream<ArcaneAnvilJeiRecipe>> cir) {
        var espada = ForgeRegistries.ITEMS.getValue(new ResourceLocation("minecraft", "iron_sword"));
        cir.setReturnValue(Stream.of(new ArcaneAnvilJeiRecipe(espada, (AbstractSpell) null)));
    }
}
