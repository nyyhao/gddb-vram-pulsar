module.exports = {
  activate() {
    this.disposable = atom.commands.add('atom-workspace', {
      'gddb-vram-budget:estimate-2k-bc7': () => {
        const bytes = Math.ceil(2048 * 2048 * 8 / 8 * (4 / 3));
        atom.notifications.addInfo(
          `2048x2048 BC7 + mipmaps = ${(bytes / 1048576).toFixed(2)} MiB — Full calculator: https://gamedevdb.com/free-tools/vram-texture-budget-calculator`
        );
      }
    });
  },
  deactivate() {
    if (this.disposable) this.disposable.dispose();
  }
};
