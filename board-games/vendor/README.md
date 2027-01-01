# Chess open-source notices

- **chess.js 1.4.0**, Jeff Hlywa and contributors, BSD-2-Clause. Unmodified ESM distribution from [npm](https://www.npmjs.com/package/chess.js/v/1.4.0); [matching source](https://github.com/jhlywa/chess.js/tree/v1.4.0); accompanying CHESS-JS-LICENSE.txt.
- **Stockfish 10.0.2 (Stockfish.js browser port)**, Stockfish contributors and nmrugg's port. GPLv3. Exact portable asm.js worker from upstream commit [8e50b722353b5fc111b240ea060e872b8b97f42e](https://github.com/nmrugg/stockfish.js/tree/8e50b722353b5fc111b240ea060e872b8b97f42e), npm [stockfish@10.0.2](https://www.npmjs.com/package/stockfish/v/10.0.2). Complete corresponding source and build script are available at the linked exact commit; no modification to the engine binary. The license is STOCKFISH-GPL-3.0.txt.

Both dependencies are served locally by this site, no third-party calls, no service fees. The surrounding UI is separate and communicates with the engine using normal UCI text messages. This older portable Stockfish engine is not presented as a current official champion or with a fixed Elo rating. Strength varies according to device and search time.
