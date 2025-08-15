import * as _utils from "https://x-titan.github.io/utils/index.js"
import * as _web_utils from "https://x-titan.github.io/web-utils/index.js"
import * as _list from "https://x-titan.github.io/list/index.js"
import * as _vector from "https://x-titan.github.io/vector/index.js"
import router from "https://x-titan.github.io/router/index.js"
import * as _loop from "https://x-titan.github.io/loop/index.js"

const log = console.log

log("---------------------------------------------")
log("This web site for testing or running scripts.")
log("---------------------------------------------")

globalThis._ = {
  _utils,
  _web_utils,
  _list,
  _vector,
  _router: router,
  _loop,
}

Object.assign(
  globalThis,
  _utils,
  _web_utils,
  _list,
  _loop,
)
