const PLUGIN_NAME = 'AddBuildIDToOutputPlugin';

class AddBuildIDToOutputPlugin {
  constructor (id) {
    this.magic = `\n// ${id} =^..^=`;
  }
  apply(compiler) {
    const {Compilation, sources: {ConcatSource}} = compiler.webpack;
    compiler.hooks.thisCompilation.tap(PLUGIN_NAME, compilation => {
      compilation.hooks.processAssets.tap({
        name: PLUGIN_NAME,
        stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE + 1
      }, assets => {
        for (const name of Object.keys(assets)) {
          if (name.endsWith('.js')) {
            compilation.updateAsset(name, source => new ConcatSource(source, this.magic));
          }
        }
      });
    });
  }
}

module.exports = AddBuildIDToOutputPlugin;
