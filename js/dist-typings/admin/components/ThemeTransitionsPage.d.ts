import ExtensionPage, { type ExtensionPageAttrs } from 'flarum/admin/components/ExtensionPage';
import type { TabItem } from 'flarum/common/components/Tabs';
import type ItemList from 'flarum/common/utils/ItemList';
import type Mithril from 'mithril';
export default class ThemeTransitionsPage extends ExtensionPage {
    private originalTheme;
    private previewActive;
    private copiedCommand;
    private copyTimer;
    oninit(vnode: Mithril.Vnode<ExtensionPageAttrs, this>): void;
    onremove(vnode: Mithril.VnodeDOM<ExtensionPageAttrs, this>): void;
    unsavedTabs(): Set<string>;
    pageTabItems(): ItemList<TabItem>;
    pageTabContent(tab: string, vnode: Mithril.VnodeDOM<ExtensionPageAttrs, this>): Mithril.Children;
    private resetThemeTransitionsButton;
    private buildDraftConfig;
    private previewTransition;
    private markCommandCopied;
    private copyInstallCommand;
    private renderEffectGroup;
    private renderEffectsTab;
    private renderCustomizationTab;
    private renderSettingsTab;
    private renderIntegrationsTab;
}
