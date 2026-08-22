function _M0DTPB4Json4Null() {}
_M0DTPB4Json4Null.prototype.$tag = 0;
const _M0DTPB4Json4Null__ = new _M0DTPB4Json4Null();
function _M0DTPB4Json4True() {}
_M0DTPB4Json4True.prototype.$tag = 1;
const _M0DTPB4Json4True__ = new _M0DTPB4Json4True();
function _M0DTPB4Json5False() {}
_M0DTPB4Json5False.prototype.$tag = 2;
const _M0DTPB4Json5False__ = new _M0DTPB4Json5False();
function _M0DTPB4Json6Number(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPB4Json6Number.prototype.$tag = 3;
function _M0DTPB4Json6String(param0) {
  this._0 = param0;
}
_M0DTPB4Json6String.prototype.$tag = 4;
function _M0DTPB4Json5Array(param0) {
  this._0 = param0;
}
_M0DTPB4Json5Array.prototype.$tag = 5;
function _M0DTPB4Json6Object(param0) {
  this._0 = param0;
}
_M0DTPB4Json6Object.prototype.$tag = 6;
const $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
}
function _M0TPC28internal7strconv9FloatInfo(param0, param1, param2) {
  this.mantissa_bits = param0;
  this.exponent_bits = param1;
  this.bias = param2;
}
function _M0TP25aidui3src3Seq(param0) {
  this.n = param0;
}
class $PanicError extends Error {}
function $panic() {
  throw new $PanicError();
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
const _M0FPB12random__seed = () => {
  if (globalThis.crypto?.getRandomValues) {
    const array = new Uint32Array(1);
    globalThis.crypto.getRandomValues(array);
    return array[0] | 0; // Convert to signed 32
  } else {
    return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
  }
};
const _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function $bound_check(arr, index) {
  if (index < 0 || index >= arr.length) throw new Error("Index out of bounds");
}
function $makebytes(a, b) {
  const arr = new Uint8Array(a);
  if (b !== 0) {
    arr.fill(b);
  }
  return arr;
}
const _M0MPB7JSArray4push = (arr, val) => { arr.push(val); };
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPB3MapGsRPB4JsonE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGsRPB4JsonE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0DTPC16result6ResultGuRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar.prototype.$tag = 5;
function _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof() {}
_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof.prototype.$tag = 4;
const _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__ = new _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof();
function _M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber.prototype.$tag = 3;
function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape.prototype.$tag = 2;
function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded() {}
_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded.prototype.$tag = 1;
const _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded__ = new _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded();
function _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPC28internal7strconv6Number(param0, param1, param2, param3) {
  this.exponent = param0;
  this.mantissa = param1;
  this.negative = param2;
  this.many_digits = param3;
}
function _M0DTPC16result6ResultGdRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $i64_clz(a) {
  a = BigInt.asUintN(64, a);
  if (a === 0n) return 64;
  const hi = Number(a >> 32n);
  if (hi !== 0) {
    return Math.clz32(hi);
  }
  return 32 + Math.clz32(Number(a & 0xffffffffn));
}
function _M0TPC28internal7strconv7Decimal(param0, param1, param2, param3, param4) {
  this.digits = param0;
  this.digits_num = param1;
  this.decimal_point = param2;
  this.negative = param3;
  this.truncated = param4;
}
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64_u(a) {
  return Number(a);
}
function _M0DTPC16option6OptionGdE4None() {}
_M0DTPC16option6OptionGdE4None.prototype.$tag = 0;
const _M0DTPC16option6OptionGdE4None__ = new _M0DTPC16option6OptionGdE4None();
function _M0DTPC16option6OptionGdE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGdE4Some.prototype.$tag = 1;
function _M0TPC14json8Position(param0, param1) {
  this.line = param0;
  this.column = param1;
}
function _M0DTPC16result6ResultGRPB4JsonRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB4JsonRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TPC14json12ParseContext(param0, param1, param2, param3) {
  this.offset = param0;
  this.input = param1;
  this.end_offset = param2;
  this.remaining_available_depth = param3;
}
function $f64_convert_i64(a) {
  return Number(BigInt.asIntN(64, a));
}
function _M0TPC14json14JsonNumberScan(param0, param1, param2, param3, param4) {
  this.negative = param0;
  this.is_integer = param1;
  this.mantissa = param2;
  this.exponent = param3;
  this.many_digits = param4;
}
function _M0DTPC16result6ResultGUdORPC16string10StringViewERPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUdORPC16string10StringViewERPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUdORPC16string10StringViewERPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUdORPC16string10StringViewERPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC14json5Token4Null() {}
_M0DTPC14json5Token4Null.prototype.$tag = 0;
const _M0DTPC14json5Token4Null__ = new _M0DTPC14json5Token4Null();
function _M0DTPC14json5Token4True() {}
_M0DTPC14json5Token4True.prototype.$tag = 1;
const _M0DTPC14json5Token4True__ = new _M0DTPC14json5Token4True();
function _M0DTPC14json5Token5False() {}
_M0DTPC14json5Token5False.prototype.$tag = 2;
const _M0DTPC14json5Token5False__ = new _M0DTPC14json5Token5False();
function _M0DTPC14json5Token6Number(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json5Token6Number.prototype.$tag = 3;
function _M0DTPC14json5Token6String(param0) {
  this._0 = param0;
}
_M0DTPC14json5Token6String.prototype.$tag = 4;
function _M0DTPC14json5Token6LBrace() {}
_M0DTPC14json5Token6LBrace.prototype.$tag = 5;
const _M0DTPC14json5Token6LBrace__ = new _M0DTPC14json5Token6LBrace();
function _M0DTPC14json5Token6RBrace() {}
_M0DTPC14json5Token6RBrace.prototype.$tag = 6;
const _M0DTPC14json5Token6RBrace__ = new _M0DTPC14json5Token6RBrace();
function _M0DTPC14json5Token8LBracket() {}
_M0DTPC14json5Token8LBracket.prototype.$tag = 7;
const _M0DTPC14json5Token8LBracket__ = new _M0DTPC14json5Token8LBracket();
function _M0DTPC14json5Token8RBracket() {}
_M0DTPC14json5Token8RBracket.prototype.$tag = 8;
const _M0DTPC14json5Token8RBracket__ = new _M0DTPC14json5Token8RBracket();
function _M0DTPC14json5Token5Comma() {}
_M0DTPC14json5Token5Comma.prototype.$tag = 9;
const _M0DTPC14json5Token5Comma__ = new _M0DTPC14json5Token5Comma();
function _M0TPB9ArrayViewGUsRPB4JsonEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
const _M0FP25aidui3src12console__log = (m) => console.log(m);
const _M0FP25aidui3src9set__html = (id, html) => { const e = document.getElementById(id); if (e) e.innerHTML = html; };
const _M0FP25aidui3src9on__click = (id, cb) => { const e = document.getElementById(id); if (e) e.addEventListener("click", () => cb()); };
const _M0FP25aidui3src14on__click__row = (id, cb) => { const e = document.getElementById(id); if (e) e.addEventListener("click", (ev) => { const t = ev && ev.target; if (t && t.closest && t.closest("button, a, input, select, textarea")) return; cb(); }); };
const _M0FP25aidui3src10on__change = (id, cb) => { const e = document.getElementById(id); if (e) e.addEventListener("change", () => cb()); };
const _M0FP25aidui3src18on__change__within = (id, cb) => { const e = document.getElementById(id); if (e) { e.addEventListener("input", () => cb()); e.addEventListener("change", () => cb()); } };
const _M0FP25aidui3src8schedule = (key, ms, cb) => { const t = (globalThis.__aid_timers = globalThis.__aid_timers || {}); if (t[key]) clearTimeout(t[key]); t[key] = setTimeout(() => cb(), ms); };
const _M0FP25aidui3src13set__disabled = (id, disabled) => { const e = document.getElementById(id); if (e) e.disabled = disabled; };
const _M0FP25aidui3src9set__text = (id, text) => { const e = document.getElementById(id); if (e) e.textContent = text; };
const _M0FP25aidui3src10fetch__get = (url, cb) => { fetch(url).then(r => r.text().then(t => cb(r.ok, r.status, t))).catch(() => cb(false, 0, "")); };
const _M0FP25aidui3src11fetch__post = (url, body, cb) => { fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body }).then(r => r.text().then(t => cb(r.ok, r.status, t))).catch(() => cb(false, 0, "")); };
const _M0FP25aidui3src10fetch__put = (url, body, cb) => { fetch(url, { method: "PUT", headers: { "Content-Type": "application/json" }, body }).then(r => r.text().then(t => cb(r.ok, r.status, t))).catch(() => cb(false, 0, "")); };
const _M0FP25aidui3src13fetch__delete = (url, cb) => { fetch(url, { method: "DELETE" }).then(r => r.text().then(t => cb(r.ok, r.status, t))).catch(() => cb(false, 0, "")); };
const _M0FP25aidui3src10get__value = (id) => { const e = document.getElementById(id); return e ? (e.value || "") : ""; };
const _M0FP25aidui3src10set__value = (id, value) => { const e = document.getElementById(id); if (e) e.value = value; };
const _M0FP25aidui3src7confirm = (m) => (typeof confirm === 'function' ? confirm(m) : true);
const _M0FP25aidui3src10save__file = (filename, content) => { const b = new Blob([content], {type:"text/yaml"}); const u = URL.createObjectURL(b); const a = document.createElement("a"); a.href = u; a.download = filename; a.click(); URL.revokeObjectURL(u); };
const _M0FPB4null = _M0DTPB4Json4Null__;
const _M0FPC16double14not__a__number = $i64_reinterpret_f64(9221120237041090561n);
const _M0FPC16double8infinity = $i64_reinterpret_f64(9218868437227405312n);
const _M0FPC16double13neg__infinity = $i64_reinterpret_f64(18442240474082181120n);
const _M0FPC28internal7strconv15range__err__str = "value out of range";
const _M0FPC28internal7strconv16syntax__err__str = "invalid syntax";
const _M0FPC28internal7strconv17min__19digit__int = 1000000000000000000n;
const _M0FPC28internal7strconv17parse__scientificN8exp__numS240 = 0n;
const _M0FPC28internal7strconv13parse__numberN11exp__numberS221 = 0n;
const _M0FPC28internal7strconv12double__info = new _M0TPC28internal7strconv9FloatInfo(52, 11, -1023);
const _M0FPC28internal7strconv25min__exponent__fast__path = 18446744073709551594n;
const _M0FPC28internal7strconv25max__exponent__fast__path = 22n;
const _M0FPC28internal7strconv36max__exponent__disguised__fast__path = 37n;
const _M0FPC28internal7strconv25max__mantissa__fast__path = 9007199254740992n;
const _M0FPC28internal7strconv6powtab = [1, 3, 6, 9, 13, 16, 19, 23, 26, 29, 33, 36, 39, 43, 46, 49, 53, 56, 59];
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1023 = { _0: 0, _1: "" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1024 = { _0: 1, _1: "5" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1025 = { _0: 1, _1: "25" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1026 = { _0: 1, _1: "125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1027 = { _0: 2, _1: "625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1028 = { _0: 2, _1: "3125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1029 = { _0: 2, _1: "15625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1030 = { _0: 3, _1: "78125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1031 = { _0: 3, _1: "390625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1032 = { _0: 3, _1: "1953125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1033 = { _0: 4, _1: "9765625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1034 = { _0: 4, _1: "48828125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1035 = { _0: 4, _1: "244140625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1036 = { _0: 4, _1: "1220703125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1037 = { _0: 5, _1: "6103515625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1038 = { _0: 5, _1: "30517578125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1039 = { _0: 5, _1: "152587890625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1040 = { _0: 6, _1: "762939453125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1041 = { _0: 6, _1: "3814697265625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1042 = { _0: 6, _1: "19073486328125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1043 = { _0: 7, _1: "95367431640625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1044 = { _0: 7, _1: "476837158203125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1045 = { _0: 7, _1: "2384185791015625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1046 = { _0: 7, _1: "11920928955078125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1047 = { _0: 8, _1: "59604644775390625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1048 = { _0: 8, _1: "298023223876953125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1049 = { _0: 8, _1: "1490116119384765625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1050 = { _0: 9, _1: "7450580596923828125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1051 = { _0: 9, _1: "37252902984619140625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1052 = { _0: 9, _1: "186264514923095703125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1053 = { _0: 10, _1: "931322574615478515625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1054 = { _0: 10, _1: "4656612873077392578125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1055 = { _0: 10, _1: "23283064365386962890625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1056 = { _0: 10, _1: "116415321826934814453125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1057 = { _0: 11, _1: "582076609134674072265625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1058 = { _0: 11, _1: "2910383045673370361328125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1059 = { _0: 11, _1: "14551915228366851806640625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1060 = { _0: 12, _1: "72759576141834259033203125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1061 = { _0: 12, _1: "363797880709171295166015625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1062 = { _0: 12, _1: "1818989403545856475830078125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1063 = { _0: 13, _1: "9094947017729282379150390625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1064 = { _0: 13, _1: "45474735088646411895751953125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1065 = { _0: 13, _1: "227373675443232059478759765625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1066 = { _0: 13, _1: "1136868377216160297393798828125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1067 = { _0: 14, _1: "5684341886080801486968994140625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1068 = { _0: 14, _1: "28421709430404007434844970703125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1069 = { _0: 14, _1: "142108547152020037174224853515625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1070 = { _0: 15, _1: "710542735760100185871124267578125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1071 = { _0: 15, _1: "3552713678800500929355621337890625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1072 = { _0: 15, _1: "17763568394002504646778106689453125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1073 = { _0: 16, _1: "88817841970012523233890533447265625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1074 = { _0: 16, _1: "444089209850062616169452667236328125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1075 = { _0: 16, _1: "2220446049250313080847263336181640625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1076 = { _0: 16, _1: "11102230246251565404236316680908203125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1077 = { _0: 17, _1: "55511151231257827021181583404541015625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1078 = { _0: 17, _1: "277555756156289135105907917022705078125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1079 = { _0: 17, _1: "1387778780781445675529539585113525390625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1080 = { _0: 18, _1: "6938893903907228377647697925567626953125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1081 = { _0: 18, _1: "34694469519536141888238489627838134765625" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1082 = { _0: 18, _1: "173472347597680709441192448139190673828125" };
const _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1083 = { _0: 19, _1: "867361737988403547205962240695953369140625" };
const _M0FPC28internal7strconv19left__shift__cheats = [_M0FPC28internal7strconv19left__shift__cheatsN5tupleS1023, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1024, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1025, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1026, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1027, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1028, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1029, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1030, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1031, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1032, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1033, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1034, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1035, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1036, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1037, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1038, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1039, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1040, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1041, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1042, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1043, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1044, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1045, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1046, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1047, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1048, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1049, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1050, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1051, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1052, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1053, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1054, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1055, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1056, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1057, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1058, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1059, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1060, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1061, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1062, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1063, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1064, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1065, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1066, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1067, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1068, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1069, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1070, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1071, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1072, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1073, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1074, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1075, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1076, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1077, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1078, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1079, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1080, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1081, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1082, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1083];
const _M0FPC28internal7strconv10int__pow10 = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
const _M0FPC28internal7strconv5table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+12, 1e+13, 1e+14, 1e+15, 1e+16, 1e+17, 1e+18, 1e+19, 1e+20, 1e+21, 1e+22, 0, 0, 0, 0, 0, 0, 0, 0, 0];
const _M0FPC28internal7strconv12checked__mulN6constrS1164 = 0n;
const _M0FPC14json17int__pow10__table = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
const _M0FPC14json12pow10__table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+12, 1e+13, 1e+14, 1e+15, 1e+16, 1e+17, 1e+18, 1e+19, 1e+20, 1e+21, 1e+22, 0, 0, 0, 0, 0, 0, 0, 0, 0];
const _M0FPC14json12checked__mulN6constrS1766 = 0n;
const _M0FP25aidui3src9api__base = "/api";
const _M0FP25aidui3src9live__seq = new _M0TP25aidui3src3Seq(0);
const _M0FPB4seed = _M0FPB12random__seed();
function _M0FPC15abort5abortGRPB4JsonE(msg) {
  return $panic();
}
function _M0FPC15abort5abortGuE(msg) {
  $panic();
}
function _M0FPC15abort5abortGOiE(msg) {
  return $panic();
}
function _M0FPB13consume4__acc(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  const _p$2 = 17;
  return Math.imul(_p << _p$2 | (_p >>> (32 - _p$2 | 0) | 0), 668265263) | 0;
}
function _M0MPB13StringBuilder21StringBuilder_2einner(size_hint) {
  return new _M0TPB13StringBuilder("");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0MPC16uint166UInt1622is__leading__surrogate(self) {
  return _M0IP016_24default__implPB7Compare6op__geGkE(self, 55296) && _M0IP016_24default__implPB7Compare6op__leGkE(self, 56319);
}
function _M0MPC16uint166UInt1623is__trailing__surrogate(self) {
  return _M0IP016_24default__implPB7Compare6op__geGkE(self, 56320) && _M0IP016_24default__implPB7Compare6op__leGkE(self, 57343);
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16string10StringView11sub_2einner(self, start, end) {
  const str_len = self.str.length;
  let abs_end;
  if (end === undefined) {
    abs_end = self.end;
  } else {
    const _Some = end;
    const _end = _Some;
    abs_end = _end < 0 ? self.end + _end | 0 : self.start + _end | 0;
  }
  const abs_start = start < 0 ? self.end + start | 0 : self.start + start | 0;
  if (abs_start >= self.start && (abs_start <= abs_end && abs_end <= self.end)) {
    if (abs_start < str_len) {
      if (!_M0MPC16uint166UInt1623is__trailing__surrogate(self.str.charCodeAt(abs_start))) {
      } else {
        $panic();
      }
    }
    if (abs_end < str_len) {
      if (!_M0MPC16uint166UInt1623is__trailing__surrogate(self.str.charCodeAt(abs_end))) {
      } else {
        $panic();
      }
    }
    return new _M0TPC16string10StringView(self.str, abs_start, abs_end);
  } else {
    return $panic();
  }
}
function _M0IP016_24default__implPB7Compare6op__leGkE(x, y) {
  return $compare_int(x, y) <= 0;
}
function _M0IP016_24default__implPB7Compare6op__geGkE(x, y) {
  return $compare_int(x, y) >= 0;
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC16string10StringView12view_2einner(self, start_offset, end_offset) {
  let end_offset$2;
  if (end_offset === undefined) {
    end_offset$2 = self.end - self.start | 0;
  } else {
    const _Some = end_offset;
    end_offset$2 = _Some;
  }
  return start_offset >= 0 && (start_offset <= end_offset$2 && end_offset$2 <= (self.end - self.start | 0)) ? new _M0TPC16string10StringView(self.str, self.start + start_offset | 0, self.start + end_offset$2 | 0) : _M0FPC15abort5abortGRPB4JsonE("Invalid index for View");
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string6String12view_2einner(self, start_offset, end_offset) {
  let end_offset$2;
  if (end_offset === undefined) {
    end_offset$2 = self.length;
  } else {
    const _Some = end_offset;
    end_offset$2 = _Some;
  }
  return start_offset >= 0 && (start_offset <= end_offset$2 && end_offset$2 <= self.length) ? new _M0TPC16string10StringView(self, start_offset, end_offset$2) : _M0FPC15abort5abortGRPB4JsonE("Invalid index for View");
}
function _M0MPC16string6String4view(self, start_offset$46$opt, end_offset) {
  let start_offset;
  if (start_offset$46$opt === undefined) {
    start_offset = 0;
  } else {
    const _Some = start_offset$46$opt;
    start_offset = _Some;
  }
  return _M0MPC16string6String12view_2einner(self, start_offset, end_offset);
}
function _M0MPC16string6String24char__length__ge_2einner(self, len, start_offset, end_offset) {
  let end_offset$2;
  if (end_offset === undefined) {
    end_offset$2 = self.length;
  } else {
    const _Some = end_offset;
    end_offset$2 = _Some;
  }
  let _tmp = start_offset;
  let _tmp$2 = 0;
  while (true) {
    const index = _tmp;
    const count = _tmp$2;
    if (index < end_offset$2 && count < len) {
      const c1 = self.charCodeAt(index);
      if (_M0MPC16uint166UInt1622is__leading__surrogate(c1) && (index + 1 | 0) < end_offset$2) {
        const c2 = self.charCodeAt(index + 1 | 0);
        if (_M0MPC16uint166UInt1623is__trailing__surrogate(c2)) {
          _tmp = index + 2 | 0;
          _tmp$2 = count + 1 | 0;
          continue;
        } else {
          _M0FPC15abort5abortGuE("invalid surrogate pair");
        }
      }
      _tmp = index + 1 | 0;
      _tmp$2 = count + 1 | 0;
      continue;
    } else {
      return count >= len;
    }
  }
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (_M0MPC16uint166UInt1623is__trailing__surrogate(c)) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (_M0MPC16uint166UInt1622is__leading__surrogate(c)) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return _M0FPC15abort5abortGOiE("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start_offset, end_offset) {
  let end_offset$2;
  if (end_offset === undefined) {
    end_offset$2 = self.length;
  } else {
    const _Some = end_offset;
    end_offset$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start_offset, end_offset$2) : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start_offset, end_offset$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0MPC15array5Array4pushGsE(self, value) {
  _M0MPB7JSArray4push(self, value);
}
function _M0MPC15array5Array4pushGcE(self, value) {
  _M0MPB7JSArray4push(self, value);
}
function _M0MPC16string10StringView9is__empty(self) {
  return (self.end - self.start | 0) === 0;
}
function _M0IPC14char4CharPB4Show10to__string(self) {
  return String.fromCodePoint(self);
}
function _M0MPC16string10StringView9get__char(self, idx) {
  if (idx >= 0 && idx < (self.end - self.start | 0)) {
    const c = self.str.charCodeAt(self.start + idx | 0);
    if (_M0MPC16uint166UInt1622is__leading__surrogate(c)) {
      if ((idx + 1 | 0) < (self.end - self.start | 0)) {
        const _p = idx + 1 | 0;
        const next = self.str.charCodeAt(self.start + _p | 0);
        return _M0MPC16uint166UInt1623is__trailing__surrogate(next) ? _M0FPB32code__point__of__surrogate__pair(c, next) : -1;
      } else {
        return -1;
      }
    } else {
      return _M0MPC16uint166UInt1623is__trailing__surrogate(c) ? -1 : c;
    }
  } else {
    return -1;
  }
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC16option6Option3mapGRPC16string10StringViewsE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGsRPB4JsonE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = (Math.imul(capacity$2, 13) | 0) / 16 | 0;
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsRPB4JsonE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB21capacity__for__length(length) {
  let capacity = _M0MPC13int3Int20next__power__of__two(length);
  const _p = capacity;
  if (length > ((Math.imul(_p, 13) | 0) / 16 | 0)) {
    capacity = Math.imul(capacity, 2) | 0;
  }
  return capacity;
}
function _M0MPB3Map20add__entry__to__tailGsRPB4JsonE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    $bound_check(_tmp, _bind);
    const _p = _tmp[_bind];
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  const _tmp = self.entries;
  $bound_check(_tmp, idx);
  _tmp[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGsRPB4JsonE(self, entry, new_idx) {
  const _tmp = self.entries;
  $bound_check(_tmp, new_idx);
  _tmp[new_idx] = entry;
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
    return;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
    return;
  }
}
function _M0MPB3Map10push__awayGsRPB4JsonE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _tmp$4 = self.entries;
    $bound_check(_tmp$4, idx$2);
    const _bind = _tmp$4[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsRPB4JsonE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsRPB4JsonE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPB4JsonE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _tmp$3 = self.entries;
    $bound_check(_tmp$3, idx);
    const _bind = _tmp$3[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPB4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPB4JsonE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPB4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPB4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPB4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPB4JsonE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPB4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map4growGsRPB4JsonE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  const _p = self.capacity;
  self.grow_at = (Math.imul(_p, 13) | 0) / 16 | 0;
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _x = _Some;
      const _next = _x.next;
      const _key = _x.key;
      const _value = _x.value;
      const _hash = _x.hash;
      _M0MPB3Map15set__with__hashGsRPB4JsonE(self, _key, _value, _hash);
      _tmp = _next;
      continue;
    }
  }
}
function _M0MPB3Map3setGsRPB4JsonE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPB4JsonE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3MapGsRPB4JsonE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    const _p = _M0FPB21capacity__for__length(length);
    capacity$2 = _capacity > _p ? _capacity : _p;
  }
  const m = _M0FPB8new__mapGsRPB4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPB4JsonE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGsRPB4JsonE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _tmp$3 = self.entries;
    $bound_check(_tmp$3, idx);
    const _bind = _tmp$3[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      const v = self.charCodeAt(i);
      acc = _M0FPB13consume4__acc(acc, v);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0MPC16double6Double7to__int(self) {
  return self !== self ? 0 : self >= 2147483647 ? 2147483647 : self <= -2147483648 ? -2147483648 : self | 0;
}
function _M0MPC15array5Array2atGcE(self, index) {
  const len = self.length;
  if (index >= 0 && index < len) {
    $bound_check(self, index);
    return self[index];
  } else {
    return $panic();
  }
}
function _M0FPC28internal7strconv10range__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv15range__err__str));
}
function _M0FPC28internal7strconv11syntax__errGdE() {
  return new _M0DTPC16result6ResultGdRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE() {
  return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE() {
  return new _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGmE(self, init, f) {
  let _tmp = self;
  let _tmp$2 = init;
  let _tmp$3 = 0;
  while (true) {
    const str = _tmp;
    const ret = _tmp$2;
    const len = _tmp$3;
    _L: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          _tmp = _x$2;
          _tmp$2 = f(_x - 48 | 0, ret);
          _tmp$3 = len + 1 | 0;
          continue;
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            _tmp = _x$2;
            continue;
          } else {
            break _L;
          }
        }
      } else {
        break _L;
      }
    }
    return { _0: str, _1: ret, _2: len };
  }
}
function _M0FPC28internal7strconv13parse__digits(s, x) {
  return _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGmE(s, x, (digit, acc) => BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0))));
}
function _M0FPC28internal7strconv20try__parse__19digits(s, x) {
  let x$2 = x;
  let len = 0;
  let _tmp = s;
  while (true) {
    const s$2 = _tmp;
    let s$3;
    _L: {
      if ((s$2.end - s$2.start | 0) >= 1) {
        const _x = s$2.str.charCodeAt(s$2.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
          if (BigInt.asUintN(64, x$2) < BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
            len = len + 1 | 0;
            x$2 = BigInt.asUintN(64, BigInt.asUintN(64, x$2 * 10n) + BigInt.asUintN(64, BigInt((_x - 48 | 0) >>> 0)));
            _tmp = _x$2;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
            _tmp = _x$2;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        }
      } else {
        s$3 = s$2;
        break _L;
      }
    }
    return { _0: s$3, _1: x$2, _2: len };
  }
}
function _M0FPC28internal7strconv17parse__scientific(s) {
  let s$2 = s;
  let neg_exp = false;
  let rest;
  let ch;
  _L: {
    _L$2: {
      const _bind = s$2;
      if ((_bind.end - _bind.start | 0) >= 1) {
        const _x = _bind.str.charCodeAt(_bind.start);
        switch (_x) {
          case 43: {
            const _x$2 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$2;
            ch = _x;
            break _L$2;
          }
          case 45: {
            const _x$3 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$3;
            ch = _x;
            break _L$2;
          }
        }
      }
      break _L;
    }
    neg_exp = ch === 45;
    s$2 = rest;
  }
  _L$2: {
    const _bind = s$2;
    if ((_bind.end - _bind.start | 0) >= 1) {
      const _x = _bind.str.charCodeAt(_bind.start);
      if (_x >= 48 && _x <= 57) {
        const _bind$2 = _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGmE(s$2, _M0FPC28internal7strconv17parse__scientificN8exp__numS240, (digit, exp_num) => BigInt.asIntN(64, exp_num) < BigInt.asIntN(64, 65536n) ? BigInt.asUintN(64, BigInt.asUintN(64, 10n * exp_num) + BigInt.asUintN(64, BigInt(digit))) : exp_num);
        const _s = _bind$2._0;
        const _exp_num = _bind$2._1;
        return neg_exp ? { _0: _s, _1: BigInt.asUintN(64, -_exp_num) } : { _0: _s, _1: _exp_num };
      } else {
        break _L$2;
      }
    } else {
      break _L$2;
    }
  }
  return undefined;
}
function _M0FPC28internal7strconv13parse__number(s) {
  let s$2;
  let negative;
  _L: {
    let rest;
    _L$2: {
      if ((s.end - s.start | 0) >= 1) {
        const _x = s.str.charCodeAt(s.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            s$2 = _x$2;
            negative = true;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            rest = _x$3;
            break _L$2;
          }
          default: {
            rest = s;
            break _L$2;
          }
        }
      } else {
        rest = s;
        break _L$2;
      }
    }
    s$2 = rest;
    negative = false;
    break _L;
  }
  if (_M0MPC16string10StringView9is__empty(s$2)) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  const _bind = _M0FPC28internal7strconv13parse__digits(s$2, 0n);
  const _s = _bind._0;
  const _mantissa = _bind._1;
  const _consumed = _bind._2;
  let mantissa = _mantissa;
  let s$3 = _s;
  let n_digits = _consumed;
  let n_after_dot = 0;
  let exponent = 0n;
  const _bind$2 = s$3;
  if ((_bind$2.end - _bind$2.start | 0) >= 1) {
    const _x = _bind$2.str.charCodeAt(_bind$2.start);
    if (_x === 46) {
      const _x$2 = new _M0TPC16string10StringView(_bind$2.str, _bind$2.start + 1 | 0, _bind$2.end);
      s$3 = _x$2;
      const _bind$3 = _M0FPC28internal7strconv13parse__digits(s$3, mantissa);
      const _new_s = _bind$3._0;
      const _new_mantissa = _bind$3._1;
      const _consumed_digit = _bind$3._2;
      s$3 = _new_s;
      mantissa = _new_mantissa;
      n_after_dot = _consumed_digit;
      exponent = BigInt.asUintN(64, -BigInt.asUintN(64, BigInt(n_after_dot)));
    }
  }
  n_digits = n_digits + n_after_dot | 0;
  if (n_digits === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  let rest;
  _L$2: {
    _L$3: {
      const _bind$3 = s$3;
      if ((_bind$3.end - _bind$3.start | 0) >= 1) {
        const _x = _bind$3.str.charCodeAt(_bind$3.start);
        switch (_x) {
          case 101: {
            const _x$2 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$2;
            break _L$3;
          }
          case 69: {
            const _x$3 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$3;
            break _L$3;
          }
        }
      }
      break _L$2;
    }
    const _bind$3 = _M0FPC28internal7strconv17parse__scientific(rest);
    let _bind$4;
    if (_bind$3 === undefined) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
    } else {
      const _Some = _bind$3;
      _bind$4 = _Some;
    }
    const _new_s = _bind$4._0;
    const _exp_number = _bind$4._1;
    s$3 = _new_s;
    exponent = BigInt.asUintN(64, exponent + _exp_number);
  }
  const _bind$3 = s$3;
  if ((_bind$3.end - _bind$3.start | 0) === 0) {
    if (n_digits <= 19) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, false));
    }
    n_digits = n_digits - 19 | 0;
    let many_digits = false;
    let _tmp = s;
    while (true) {
      const s$4 = _tmp;
      _L$3: {
        let rest$2;
        let ch;
        _L$4: {
          if ((s$4.end - s$4.start | 0) >= 1) {
            const _x = s$4.str.charCodeAt(s$4.start);
            switch (_x) {
              case 48: {
                const _x$2 = new _M0TPC16string10StringView(s$4.str, s$4.start + 1 | 0, s$4.end);
                rest$2 = _x$2;
                ch = _x;
                break _L$4;
              }
              case 46: {
                const _x$3 = new _M0TPC16string10StringView(s$4.str, s$4.start + 1 | 0, s$4.end);
                rest$2 = _x$3;
                ch = _x;
                break _L$4;
              }
              default: {
                break _L$3;
              }
            }
          } else {
            break _L$3;
          }
        }
        n_digits = n_digits - ((ch - 46 | 0) / 2 | 0) | 0;
        _tmp = rest$2;
        continue;
      }
      break;
    }
    let mantissa$2 = mantissa;
    if (n_digits > 0) {
      many_digits = true;
      mantissa$2 = 0n;
      const _bind$4 = _M0FPC28internal7strconv20try__parse__19digits(s, mantissa$2);
      const _s$2 = _bind$4._0;
      const _new_mantissa = _bind$4._1;
      const _consumed_digit = _bind$4._2;
      mantissa$2 = _new_mantissa;
      let _tmp$2;
      if (BigInt.asUintN(64, mantissa$2) >= BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
        _tmp$2 = _consumed_digit;
      } else {
        if (_M0MPC16string6String24char__length__ge_2einner(_s$2.str, 1, _s$2.start, _s$2.end)) {
          const _tmp$3 = _s$2.str;
          const _bind$5 = _M0MPC16string6String29offset__of__nth__char_2einner(_s$2.str, 1, _s$2.start, _s$2.end);
          let _tmp$4;
          if (_bind$5 === undefined) {
            _tmp$4 = _s$2.end;
          } else {
            const _Some = _bind$5;
            _tmp$4 = _Some;
          }
          const _x = new _M0TPC16string10StringView(_tmp$3, _tmp$4, _s$2.end);
          const _bind$6 = _M0FPC28internal7strconv20try__parse__19digits(_x, mantissa$2);
          const _new_mantissa$2 = _bind$6._1;
          const _consumed_digit$2 = _bind$6._2;
          mantissa$2 = _new_mantissa$2;
          _tmp$2 = _consumed_digit$2;
        } else {
          return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
        }
      }
      exponent = BigInt.asUintN(64, BigInt(_tmp$2));
      exponent = BigInt.asUintN(64, exponent + _M0FPC28internal7strconv13parse__numberN11exp__numberS221);
    }
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa$2, negative, many_digits));
  } else {
    return _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE();
  }
}
function _M0FPC28internal7strconv15parse__inf__nan(rest) {
  let pos;
  let rest$2;
  _L: {
    let rest$3;
    _L$2: {
      if ((rest.end - rest.start | 0) >= 1) {
        const _x = rest.str.charCodeAt(rest.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            pos = false;
            rest$2 = _x$2;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            rest$3 = _x$3;
            break _L$2;
          }
          default: {
            rest$3 = rest;
            break _L$2;
          }
        }
      } else {
        rest$3 = rest;
        break _L$2;
      }
    }
    pos = true;
    rest$2 = rest$3;
    break _L;
  }
  const _data = rest$2.str;
  const _start = rest$2.start;
  const _end = _start + (rest$2.end - rest$2.start | 0) | 0;
  let _cursor = _start;
  let accept_state = -1;
  let match_end = -1;
  _L$2: {
    _L$3: {
      if ((_cursor + 2 | 0) < _end) {
        _L$4: {
          _L$5: {
            const _p = _cursor;
            const next_char = _data.charCodeAt(_p);
            _cursor = _cursor + 1 | 0;
            if (next_char < 79) {
              if (next_char < 74) {
                if (next_char < 73) {
                  break _L$2;
                } else {
                  break _L$4;
                }
              } else {
                if (next_char > 77) {
                  break _L$5;
                } else {
                  break _L$2;
                }
              }
            } else {
              if (next_char > 104) {
                if (next_char < 110) {
                  if (next_char < 106) {
                    break _L$4;
                  } else {
                    break _L$2;
                  }
                } else {
                  if (next_char > 110) {
                    break _L$2;
                  } else {
                    break _L$5;
                  }
                }
              } else {
                break _L$2;
              }
            }
          }
          _L$6: {
            const _p = _cursor;
            const next_char = _data.charCodeAt(_p);
            _cursor = _cursor + 1 | 0;
            if (next_char < 66) {
              if (next_char < 65) {
                break _L$2;
              } else {
                break _L$6;
              }
            } else {
              if (next_char > 96) {
                if (next_char < 98) {
                  break _L$6;
                } else {
                  break _L$2;
                }
              } else {
                break _L$2;
              }
            }
          }
          _L$7: {
            const _p = _cursor;
            const next_char = _data.charCodeAt(_p);
            _cursor = _cursor + 1 | 0;
            if (next_char < 79) {
              if (next_char < 78) {
                break _L$2;
              } else {
                break _L$7;
              }
            } else {
              if (next_char > 109) {
                if (next_char < 111) {
                  break _L$7;
                } else {
                  break _L$2;
                }
              } else {
                break _L$2;
              }
            }
          }
          if (_cursor < _end) {
            break _L$2;
          } else {
            accept_state = 0;
            match_end = _cursor;
            break _L$2;
          }
        }
        _L$5: {
          const _p = _cursor;
          const next_char = _data.charCodeAt(_p);
          _cursor = _cursor + 1 | 0;
          if (next_char < 79) {
            if (next_char < 78) {
              break _L$2;
            } else {
              break _L$5;
            }
          } else {
            if (next_char > 109) {
              if (next_char < 111) {
                break _L$5;
              } else {
                break _L$2;
              }
            } else {
              break _L$2;
            }
          }
        }
        _L$6: {
          const _p = _cursor;
          const next_char = _data.charCodeAt(_p);
          _cursor = _cursor + 1 | 0;
          if (next_char < 71) {
            if (next_char < 70) {
              break _L$2;
            } else {
              break _L$6;
            }
          } else {
            if (next_char > 101) {
              if (next_char < 103) {
                break _L$6;
              } else {
                break _L$2;
              }
            } else {
              break _L$2;
            }
          }
        }
        if (_cursor < _end) {
          _L$7: {
            const _p = _cursor;
            const next_char = _data.charCodeAt(_p);
            _cursor = _cursor + 1 | 0;
            if (next_char < 74) {
              if (next_char < 73) {
                break _L$2;
              } else {
                break _L$7;
              }
            } else {
              if (next_char > 104) {
                if (next_char < 106) {
                  break _L$7;
                } else {
                  break _L$2;
                }
              } else {
                break _L$2;
              }
            }
          }
          if ((_cursor + 3 | 0) < _end) {
            _L$8: {
              const _p = _cursor;
              const next_char = _data.charCodeAt(_p);
              _cursor = _cursor + 1 | 0;
              if (next_char < 79) {
                if (next_char < 78) {
                  break _L$2;
                } else {
                  break _L$8;
                }
              } else {
                if (next_char > 109) {
                  if (next_char < 111) {
                    break _L$8;
                  } else {
                    break _L$2;
                  }
                } else {
                  break _L$2;
                }
              }
            }
            _L$9: {
              const _p = _cursor;
              const next_char = _data.charCodeAt(_p);
              _cursor = _cursor + 1 | 0;
              if (next_char < 74) {
                if (next_char < 73) {
                  break _L$2;
                } else {
                  break _L$9;
                }
              } else {
                if (next_char > 104) {
                  if (next_char < 106) {
                    break _L$9;
                  } else {
                    break _L$2;
                  }
                } else {
                  break _L$2;
                }
              }
            }
            _L$10: {
              const _p = _cursor;
              const next_char = _data.charCodeAt(_p);
              _cursor = _cursor + 1 | 0;
              if (next_char < 85) {
                if (next_char < 84) {
                  break _L$2;
                } else {
                  break _L$10;
                }
              } else {
                if (next_char > 115) {
                  if (next_char < 117) {
                    break _L$10;
                  } else {
                    break _L$2;
                  }
                } else {
                  break _L$2;
                }
              }
            }
            _L$11: {
              const _p = _cursor;
              const next_char = _data.charCodeAt(_p);
              _cursor = _cursor + 1 | 0;
              if (next_char < 90) {
                if (next_char < 89) {
                  break _L$2;
                } else {
                  break _L$11;
                }
              } else {
                if (next_char > 120) {
                  if (next_char < 122) {
                    break _L$11;
                  } else {
                    break _L$2;
                  }
                } else {
                  break _L$2;
                }
              }
            }
            if (_cursor < _end) {
              break _L$2;
            } else {
              break _L$3;
            }
          } else {
            break _L$2;
          }
        } else {
          break _L$3;
        }
      } else {
        break _L$2;
      }
    }
    accept_state = 1;
    match_end = _cursor;
    break _L$2;
  }
  switch (accept_state) {
    case 0: {
      return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double14not__a__number);
    }
    case 1: {
      return pos ? new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double8infinity) : new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double13neg__infinity);
    }
    default: {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  }
}
function _M0FPC28internal7strconv12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC28internal7strconv12checked__mulN6constrS1164;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  if (BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient)) {
    return undefined;
  }
  return BigInt.asUintN(64, a * b);
}
function _M0FPC28internal7strconv17check__underscore(str) {
  let rest;
  if ((str.end - str.start | 0) >= 1) {
    const _x = str.str.charCodeAt(str.start);
    switch (_x) {
      case 43: {
        const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
        rest = _x$2;
        break;
      }
      case 45: {
        const _x$3 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
        rest = _x$3;
        break;
      }
      default: {
        rest = str;
      }
    }
  } else {
    rest = str;
  }
  let rest$2;
  let allow_underscore;
  let hex;
  _L: {
    const _data = rest.str;
    const _start = rest.start;
    const _end = _start + (rest.end - rest.start | 0) | 0;
    let _cursor = _start;
    let accept_state = -1;
    let match_end = -1;
    _L$2: {
      if ((_cursor + 1 | 0) < _end) {
        const _p = _cursor;
        if (_data.charCodeAt(_p) === 48) {
          _cursor = _cursor + 1 | 0;
          _L$3: {
            _L$4: {
              _L$5: {
                const _p$2 = _cursor;
                const next_char = _data.charCodeAt(_p$2);
                _cursor = _cursor + 1 | 0;
                if (next_char < 89) {
                  if (next_char < 79) {
                    if (next_char === 66) {
                      break _L$3;
                    } else {
                      break _L$2;
                    }
                  } else {
                    if (next_char > 79) {
                      if (next_char < 88) {
                        break _L$2;
                      } else {
                        break _L$5;
                      }
                    } else {
                      break _L$4;
                    }
                  }
                } else {
                  if (next_char > 97) {
                    if (next_char < 112) {
                      if (next_char < 99) {
                        break _L$3;
                      } else {
                        if (next_char > 110) {
                          break _L$4;
                        } else {
                          break _L$2;
                        }
                      }
                    } else {
                      if (next_char > 119) {
                        if (next_char < 121) {
                          break _L$5;
                        } else {
                          break _L$2;
                        }
                      } else {
                        break _L$2;
                      }
                    }
                  } else {
                    break _L$2;
                  }
                }
              }
              accept_state = 2;
              match_end = _cursor;
              break _L$2;
            }
            accept_state = 1;
            match_end = _cursor;
            break _L$2;
          }
          accept_state = 0;
          match_end = _cursor;
          break _L$2;
        } else {
          break _L$2;
        }
      } else {
        break _L$2;
      }
    }
    switch (accept_state) {
      case 2: {
        const rest$3 = _M0MPC16string6String4view(_data, match_end, _end);
        rest$2 = rest$3;
        allow_underscore = true;
        hex = true;
        break _L;
      }
      case 1: {
        const rest$4 = _M0MPC16string6String4view(_data, match_end, _end);
        rest$2 = rest$4;
        allow_underscore = true;
        hex = false;
        break _L;
      }
      case 0: {
        const rest$5 = _M0MPC16string6String4view(_data, match_end, _end);
        rest$2 = rest$5;
        allow_underscore = true;
        hex = false;
        break _L;
      }
      default: {
        rest$2 = rest;
        allow_underscore = false;
        hex = false;
        break _L;
      }
    }
  }
  let _tmp = rest$2;
  let _tmp$2 = allow_underscore;
  let _tmp$3 = false;
  while (true) {
    const rest$3 = _tmp;
    const allow_underscore$2 = _tmp$2;
    const follow_underscore = _tmp$3;
    let rest$4;
    _L$2: {
      _L$3: {
        let rest$5;
        _L$4: {
          _L$5: {
            let rest$6;
            _L$6: {
              let rest$7;
              _L$7: {
                if ((rest$3.end - rest$3.start | 0) === 0) {
                  return true;
                } else {
                  if ((rest$3.end - rest$3.start | 0) === 1) {
                    const _x = rest$3.str.charCodeAt(rest$3.start);
                    if (_x === 95) {
                      return false;
                    } else {
                      if (_x >= 48 && _x <= 57) {
                        const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                        rest$7 = _x$2;
                        break _L$7;
                      } else {
                        if (_x >= 97 && _x <= 102) {
                          const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                          if (hex) {
                            rest$6 = _x$2;
                            break _L$6;
                          } else {
                            if (_x === 101) {
                              if (follow_underscore === true) {
                                break _L$5;
                              } else {
                                rest$5 = _x$2;
                                break _L$4;
                              }
                            } else {
                              if (follow_underscore === true) {
                                break _L$3;
                              } else {
                                rest$4 = _x$2;
                                break _L$2;
                              }
                            }
                          }
                        } else {
                          if (_x >= 65 && _x <= 70) {
                            const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                            if (hex) {
                              rest$6 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 69) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$5 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x === 46) {
                              if (follow_underscore === true) {
                                break _L$5;
                              } else {
                                const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                                rest$5 = _x$2;
                                break _L$4;
                              }
                            } else {
                              if (_x === 43) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                                  rest$5 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 45) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                                    rest$5 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    const _tmp$4 = rest$3.str;
                                    const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest$3.str, 1, rest$3.start, rest$3.end);
                                    let _tmp$5;
                                    if (_bind === undefined) {
                                      _tmp$5 = rest$3.end;
                                    } else {
                                      const _Some = _bind;
                                      _tmp$5 = _Some;
                                    }
                                    const _x$2 = new _M0TPC16string10StringView(_tmp$4, _tmp$5, rest$3.end);
                                    rest$4 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  } else {
                    const _x = rest$3.str.charCodeAt(rest$3.start);
                    if (_x === 95) {
                      if (allow_underscore$2 === false) {
                        return false;
                      } else {
                        const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                        _tmp = _x$2;
                        _tmp$2 = false;
                        _tmp$3 = true;
                        continue;
                      }
                    } else {
                      if (_x >= 48 && _x <= 57) {
                        const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                        rest$7 = _x$2;
                        break _L$7;
                      } else {
                        if (_x >= 97 && _x <= 102) {
                          const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                          if (hex) {
                            rest$6 = _x$2;
                            break _L$6;
                          } else {
                            if (_x === 101) {
                              if (follow_underscore === true) {
                                break _L$5;
                              } else {
                                rest$5 = _x$2;
                                break _L$4;
                              }
                            } else {
                              if (follow_underscore === true) {
                                break _L$3;
                              } else {
                                rest$4 = _x$2;
                                break _L$2;
                              }
                            }
                          }
                        } else {
                          if (_x >= 65 && _x <= 70) {
                            const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                            if (hex) {
                              rest$6 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 69) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$5 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x === 46) {
                              if (follow_underscore === true) {
                                break _L$5;
                              } else {
                                const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                                rest$5 = _x$2;
                                break _L$4;
                              }
                            } else {
                              if (_x === 43) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                                  rest$5 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 45) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                                    rest$5 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    const _tmp$4 = rest$3.str;
                                    const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest$3.str, 1, rest$3.start, rest$3.end);
                                    let _tmp$5;
                                    if (_bind === undefined) {
                                      _tmp$5 = rest$3.end;
                                    } else {
                                      const _Some = _bind;
                                      _tmp$5 = _Some;
                                    }
                                    const _x$2 = new _M0TPC16string10StringView(_tmp$4, _tmp$5, rest$3.end);
                                    rest$4 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
              _tmp = rest$7;
              _tmp$2 = true;
              _tmp$3 = false;
              continue;
            }
            _tmp = rest$6;
            _tmp$2 = true;
            _tmp$3 = false;
            continue;
          }
          return false;
        }
        _tmp = rest$5;
        _tmp$2 = false;
        _tmp$3 = false;
        continue;
      }
      return false;
    }
    _tmp = rest$4;
    _tmp$2 = false;
    _tmp$3 = false;
    continue;
  }
}
function _M0MPC28internal7strconv7Decimal9new__priv() {
  return new _M0TPC28internal7strconv7Decimal($makebytes(800, 0), 0, 0, false, false);
}
function _M0MPC28internal7strconv7Decimal4trim(self) {
  while (true) {
    let _tmp;
    if (self.digits_num > 0) {
      const _tmp$2 = self.digits;
      const _tmp$3 = self.digits_num - 1 | 0;
      $bound_check(_tmp$2, _tmp$3);
      const _p = _tmp$2[_tmp$3];
      const _p$2 = 0;
      _tmp = _p === _p$2;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      self.digits_num = self.digits_num - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (self.digits_num === 0) {
    self.decimal_point = 0;
    return;
  } else {
    return;
  }
}
function _M0FPC28internal7strconv26parse__decimal__from__view(str) {
  const d = _M0MPC28internal7strconv7Decimal9new__priv();
  let has_dp = false;
  let has_digits = false;
  let rest;
  _L: {
    _L$2: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            d.negative = true;
            rest = _x$2;
            break;
          }
          case 43: {
            rest = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            break;
          }
          default: {
            break _L$2;
          }
        }
      } else {
        break _L$2;
      }
      break _L;
    }
    rest = str;
  }
  let rest$2;
  let _tmp = rest;
  while (true) {
    const rest$3 = _tmp;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$3.end - rest$3.start | 0) >= 1) {
          const _x = rest$3.str.charCodeAt(rest$3.start);
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
            _tmp = _x$2;
            continue;
          } else {
            if (_x === 46) {
              const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
              if (!has_dp) {
                has_dp = true;
                d.decimal_point = d.digits_num;
                _tmp = _x$2;
                continue;
              } else {
                const _bind = _M0FPC28internal7strconv11syntax__errGuE();
                if (_bind.$tag === 1) {
                  const _ok = _bind;
                  _ok._0;
                } else {
                  return _bind;
                }
              }
            } else {
              if (_x >= 48 && _x <= 57) {
                const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                has_digits = true;
                if (_x === 48 && d.digits_num === 0) {
                  d.decimal_point = d.decimal_point - 1 | 0;
                  _tmp = _x$2;
                  continue;
                }
                if (d.digits_num < d.digits.length) {
                  const _tmp$2 = d.digits;
                  const _tmp$3 = d.digits_num;
                  $bound_check(_tmp$2, _tmp$3);
                  _tmp$2[_tmp$3] = (_x - 48 | 0) & 255;
                  d.digits_num = d.digits_num + 1 | 0;
                } else {
                  if (_x !== 48) {
                    d.truncated = true;
                  }
                }
                _tmp = _x$2;
                continue;
              } else {
                rest$4 = rest$3;
                break _L$3;
              }
            }
          }
        } else {
          rest$4 = rest$3;
          break _L$3;
        }
        break _L$2;
      }
      rest$2 = rest$4;
      break;
    }
    continue;
  }
  if (has_digits) {
    if (!has_dp) {
      d.decimal_point = d.digits_num;
    }
    let rest$3;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$2.end - rest$2.start | 0) >= 1) {
          const _x = rest$2.str.charCodeAt(rest$2.start);
          switch (_x) {
            case 101: {
              const _x$2 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$2;
              break _L$3;
            }
            case 69: {
              const _x$3 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$3;
              break _L$3;
            }
            default: {
              rest$3 = rest$2;
            }
          }
        } else {
          rest$3 = rest$2;
        }
        break _L$2;
      }
      let exp_sign = 1;
      let rest$5;
      if ((rest$4.end - rest$4.start | 0) >= 1) {
        const _x = rest$4.str.charCodeAt(rest$4.start);
        switch (_x) {
          case 43: {
            rest$5 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            break;
          }
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            exp_sign = -1;
            rest$5 = _x$2;
            break;
          }
          default: {
            rest$5 = rest$4;
          }
        }
      } else {
        rest$5 = rest$4;
      }
      _L$4: {
        _L$5: {
          if ((rest$5.end - rest$5.start | 0) >= 1) {
            const _x = rest$5.str.charCodeAt(rest$5.start);
            if (_x >= 48 && _x <= 57) {
              const exp_limit = exp_sign > 0 ? (d.decimal_point < 311 ? 311 - d.decimal_point | 0 : 0) : d.decimal_point > -331 ? d.decimal_point + 331 | 0 : 0;
              let exp = 0;
              let rest$6;
              let _tmp$2 = rest$5;
              while (true) {
                const rest$7 = _tmp$2;
                let rest$8;
                _L$6: {
                  if ((rest$7.end - rest$7.start | 0) >= 1) {
                    const _x$2 = rest$7.str.charCodeAt(rest$7.start);
                    if (_x$2 === 95) {
                      const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                      _tmp$2 = _x$3;
                      continue;
                    } else {
                      if (_x$2 >= 48 && _x$2 <= 57) {
                        const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                        if (exp < exp_limit) {
                          exp = (Math.imul(exp, 10) | 0) + (_x$2 - 48 | 0) | 0;
                          if (exp > exp_limit) {
                            exp = exp_limit;
                          }
                        }
                        _tmp$2 = _x$3;
                        continue;
                      } else {
                        rest$8 = rest$7;
                        break _L$6;
                      }
                    }
                  } else {
                    rest$8 = rest$7;
                    break _L$6;
                  }
                }
                rest$6 = rest$8;
                break;
              }
              d.decimal_point = d.decimal_point + (Math.imul(exp_sign, exp) | 0) | 0;
              rest$3 = rest$6;
            } else {
              break _L$5;
            }
          } else {
            break _L$5;
          }
          break _L$4;
        }
        const _bind = _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
        if (_bind.$tag === 1) {
          const _ok = _bind;
          rest$3 = _ok._0;
        } else {
          return _bind;
        }
      }
    }
    if ((rest$3.end - rest$3.start | 0) === 0) {
      _M0MPC28internal7strconv7Decimal4trim(d);
      return new _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(d);
    } else {
      return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
  }
}
function _M0FPC28internal7strconv20parse__decimal__priv(str) {
  return _M0FPC28internal7strconv26parse__decimal__from__view(str);
}
function _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, negative) {
  const biased_exp = exponent - _M0FPC28internal7strconv12double__info.bias | 0;
  let bits = BigInt.asUintN(64, mantissa & BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) - 1n));
  const exp_bits = BigInt.asUintN(64, BigInt(biased_exp & ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)));
  bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, exp_bits << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)));
  if (negative) {
    bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) << BigInt(_M0FPC28internal7strconv12double__info.exponent_bits & 63)));
  }
  return bits;
}
function _M0MPC28internal7strconv7Decimal17should__round__up(self, d) {
  if (d < 0 || d >= self.digits_num) {
    return false;
  }
  let _tmp;
  const _tmp$2 = self.digits;
  $bound_check(_tmp$2, d);
  if (_tmp$2[d] === 5) {
    _tmp = (d + 1 | 0) === self.digits_num;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    if (self.truncated) {
      return true;
    }
    let _tmp$3;
    if (d > 0) {
      const _tmp$4 = self.digits;
      const _tmp$5 = d - 1 | 0;
      $bound_check(_tmp$4, _tmp$5);
      _tmp$3 = (_tmp$4[_tmp$5] % 2 | 0) !== 0;
    } else {
      _tmp$3 = false;
    }
    return _tmp$3;
  }
  const _tmp$3 = self.digits;
  $bound_check(_tmp$3, d);
  return _tmp$3[d] >= 5;
}
function _M0MPC28internal7strconv7Decimal16rounded__integer(self) {
  if (self.decimal_point > 20) {
    return 18446744073709551615n;
  }
  let _tmp = 0n;
  let _tmp$2 = 0;
  while (true) {
    const n = _tmp;
    const i = _tmp$2;
    if (i < self.decimal_point && i < self.digits_num) {
      const _tmp$3 = BigInt.asUintN(64, n * 10n);
      const _tmp$4 = self.digits;
      $bound_check(_tmp$4, i);
      const _p = _tmp$4[i];
      _tmp = BigInt.asUintN(64, _tmp$3 + BigInt.asUintN(64, BigInt(_p)));
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      let n$2;
      let _tmp$3 = n;
      let _tmp$4 = i;
      while (true) {
        const n$3 = _tmp$3;
        const i$2 = _tmp$4;
        if (i$2 < self.decimal_point) {
          _tmp$3 = BigInt.asUintN(64, n$3 * 10n);
          _tmp$4 = i$2 + 1 | 0;
          continue;
        } else {
          n$2 = n$3;
          break;
        }
      }
      return _M0MPC28internal7strconv7Decimal17should__round__up(self, self.decimal_point) ? BigInt.asUintN(64, n$2 + 1n) : n$2;
    }
  }
}
function _M0MPC28internal7strconv7Decimal11new__digits(self, s) {
  $bound_check(_M0FPC28internal7strconv19left__shift__cheats, s);
  const new_digits = _M0FPC28internal7strconv19left__shift__cheats[s]._0;
  $bound_check(_M0FPC28internal7strconv19left__shift__cheats, s);
  const cheat_num = _M0FPC28internal7strconv19left__shift__cheats[s]._1;
  const _bind = cheat_num.length;
  let less;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      if (i >= self.digits_num) {
        less = true;
        break;
      }
      const d = cheat_num.charCodeAt(i) - 48 | 0;
      const _tmp$2 = self.digits;
      $bound_check(_tmp$2, i);
      if (_tmp$2[i] !== d) {
        const _tmp$3 = self.digits;
        $bound_check(_tmp$3, i);
        less = _tmp$3[i] < d;
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      less = false;
      break;
    }
  }
  return less ? new_digits - 1 | 0 : new_digits;
}
function _M0MPC28internal7strconv7Decimal11left__shift(self, s) {
  const new_digits = _M0MPC28internal7strconv7Decimal11new__digits(self, s);
  let read_index = self.digits_num;
  let write_index = self.digits_num + new_digits | 0;
  let acc = 0n;
  read_index = read_index - 1 | 0;
  while (true) {
    if (read_index >= 0) {
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      $bound_check(_tmp, _tmp$2);
      const _p = _tmp[_tmp$2];
      const d = BigInt.asUintN(64, BigInt(_p));
      acc = BigInt.asUintN(64, acc + BigInt.asUintN(64, d << BigInt(s & 63)));
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, acc) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, quo * 10n)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$3 = self.digits;
        const _tmp$4 = write_index;
        $bound_check(_tmp$3, _tmp$4);
        _tmp$3[_tmp$4] = rem & 255;
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      read_index = read_index - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, 0n)) {
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, acc) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, 10n * quo)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp = self.digits;
        const _tmp$2 = write_index;
        $bound_check(_tmp, _tmp$2);
        _tmp[_tmp$2] = rem & 255;
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      continue;
    } else {
      break;
    }
  }
  self.digits_num = self.digits_num + new_digits | 0;
  if (self.digits_num > self.digits.length) {
    self.digits_num = self.digits.length;
  }
  self.decimal_point = self.decimal_point + new_digits | 0;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal12right__shift(self, s) {
  let read_index = 0;
  let write_index = 0;
  let acc = 0n;
  while (true) {
    if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
      if (read_index >= self.digits_num) {
        while (true) {
          if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
            acc = BigInt.asUintN(64, acc * 10n);
            read_index = read_index + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break;
      }
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      $bound_check(_tmp, _tmp$2);
      const d = _tmp[_tmp$2];
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  self.decimal_point = self.decimal_point - (read_index - 1 | 0) | 0;
  const mask = BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(s & 63)) - 1n);
  while (true) {
    if (read_index < self.digits_num) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      const _tmp = self.digits;
      const _tmp$2 = write_index;
      $bound_check(_tmp, _tmp$2);
      _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
      write_index = write_index + 1 | 0;
      acc = BigInt.asUintN(64, acc & mask);
      const _tmp$3 = self.digits;
      const _tmp$4 = read_index;
      $bound_check(_tmp$3, _tmp$4);
      const d = _tmp$3[_tmp$4];
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asUintN(64, acc) > BigInt.asUintN(64, 0n)) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      if (write_index < self.digits.length) {
        const _tmp = self.digits;
        const _tmp$2 = write_index;
        $bound_check(_tmp, _tmp$2);
        _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
        write_index = write_index + 1 | 0;
      } else {
        if (BigInt.asUintN(64, out) > BigInt.asUintN(64, 0n)) {
          self.truncated = true;
        }
      }
      acc = BigInt.asUintN(64, acc & mask);
      acc = BigInt.asUintN(64, acc * 10n);
      continue;
    } else {
      break;
    }
  }
  self.digits_num = write_index;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal11shift__priv(self, s) {
  if (self.digits_num === 0) {
    return undefined;
  }
  let s$2 = s;
  if (s$2 > 0) {
    while (true) {
      if (s$2 > 59) {
        _M0MPC28internal7strconv7Decimal11left__shift(self, 59);
        s$2 = s$2 - 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal11left__shift(self, s$2);
  }
  if (s$2 < 0) {
    while (true) {
      if (s$2 < -59) {
        _M0MPC28internal7strconv7Decimal12right__shift(self, 59);
        s$2 = s$2 + 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal12right__shift(self, -s$2 | 0);
    return;
  } else {
    return;
  }
}
function _M0MPC28internal7strconv7Decimal16to__double__priv(self) {
  let exponent = 0;
  let mantissa = 0n;
  if (self.digits_num === 0 || self.decimal_point < -330) {
    mantissa = 0n;
    exponent = _M0FPC28internal7strconv12double__info.bias;
    const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
    return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
  }
  if (self.decimal_point > 310) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  while (true) {
    if (self.decimal_point > 0) {
      let n = 0;
      if (self.decimal_point >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = self.decimal_point;
        $bound_check(_M0FPC28internal7strconv6powtab, _p);
        n = _M0FPC28internal7strconv6powtab[_p];
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
      exponent = exponent + n | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    let _tmp;
    if (self.decimal_point < 0) {
      _tmp = true;
    } else {
      let _tmp$2;
      if (self.decimal_point === 0) {
        const _tmp$3 = self.digits;
        $bound_check(_tmp$3, 0);
        _tmp$2 = _tmp$3[0] < 5;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    }
    if (_tmp) {
      let n = 0;
      if ((-self.decimal_point | 0) >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = -self.decimal_point | 0;
        $bound_check(_M0FPC28internal7strconv6powtab, _p);
        n = _M0FPC28internal7strconv6powtab[_p];
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, n);
      exponent = exponent - n | 0;
      continue;
    } else {
      break;
    }
  }
  exponent = exponent - 1 | 0;
  if (exponent < (_M0FPC28internal7strconv12double__info.bias + 1 | 0)) {
    const n = (_M0FPC28internal7strconv12double__info.bias + 1 | 0) - exponent | 0;
    _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
    exponent = exponent + n | 0;
  }
  if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  _M0MPC28internal7strconv7Decimal11shift__priv(self, _M0FPC28internal7strconv12double__info.mantissa_bits + 1 | 0);
  mantissa = _M0MPC28internal7strconv7Decimal16rounded__integer(self);
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, BigInt.asUintN(64, 2n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) {
    mantissa = BigInt.asUintN(64, BigInt.asIntN(64, mantissa) >> BigInt(1 & 63));
    exponent = exponent + 1 | 0;
    if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
      const _bind = _M0FPC28internal7strconv10range__errGuE();
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
    }
  }
  if (BigInt.asUintN(64, BigInt.asUintN(64, mantissa & BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) === BigInt.asUintN(64, 0n)) {
    exponent = _M0FPC28internal7strconv12double__info.bias;
  }
  const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
  return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
}
function _M0FPC28internal7strconv17pow10__fast__path(exponent) {
  const _p = exponent & 31;
  $bound_check(_M0FPC28internal7strconv5table, _p);
  return _M0FPC28internal7strconv5table[_p];
}
function _M0MPC28internal7strconv6Number14is__fast__path(self) {
  return BigInt.asIntN(64, _M0FPC28internal7strconv25min__exponent__fast__path) <= BigInt.asIntN(64, self.exponent) && (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv36max__exponent__disguised__fast__path) && (BigInt.asUintN(64, self.mantissa) <= BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path) && !self.many_digits));
}
function _M0MPC28internal7strconv6Number15try__fast__path(self) {
  if (_M0MPC28internal7strconv6Number14is__fast__path(self)) {
    let value;
    if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv25max__exponent__fast__path)) {
      const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
      value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC28internal7strconv17pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
    } else {
      const shift = BigInt.asUintN(64, self.exponent - _M0FPC28internal7strconv25max__exponent__fast__path);
      const _tmp = self.mantissa;
      const _p = Number(BigInt.asIntN(32, shift)) | 0;
      $bound_check(_M0FPC28internal7strconv10int__pow10, _p);
      const _bind = _M0FPC28internal7strconv12checked__mul(_tmp, _M0FPC28internal7strconv10int__pow10[_p]);
      let mantissa;
      if (_bind === undefined) {
        return _M0DTPC16option6OptionGdE4None__;
      } else {
        const _Some = _bind;
        mantissa = _Some;
      }
      if (BigInt.asUintN(64, mantissa) > BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path)) {
        return _M0DTPC16option6OptionGdE4None__;
      }
      value = $f64_convert_i64_u(BigInt.asUintN(64, mantissa)) * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, _M0FPC28internal7strconv25max__exponent__fast__path)) | 0);
    }
    if (self.negative) {
      value = -value;
    }
    return new _M0DTPC16option6OptionGdE4Some(value);
  } else {
    return _M0DTPC16option6OptionGdE4None__;
  }
}
function _M0FPC28internal7strconv13parse__double(str) {
  if ((str.end - str.start | 0) > 0) {
    if (_M0FPC28internal7strconv17check__underscore(str)) {
      const _bind = _M0FPC28internal7strconv13parse__number(str);
      let _bind$2;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _bind$2 = _ok._0;
      } else {
        return _bind;
      }
      if (_bind$2 === undefined) {
        return _M0FPC28internal7strconv15parse__inf__nan(str);
      } else {
        const _Some = _bind$2;
        const _num = _Some;
        const _bind$3 = _M0MPC28internal7strconv6Number15try__fast__path(_num);
        if (_bind$3.$tag === 1) {
          const _Some$2 = _bind$3;
          const _value = _Some$2._0;
          return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_value);
        } else {
          const _bind$4 = _M0FPC28internal7strconv20parse__decimal__priv(str);
          let _tmp;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp = _ok._0;
          } else {
            return _bind$4;
          }
          return _M0MPC28internal7strconv7Decimal16to__double__priv(_tmp);
        }
      }
    } else {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGdE();
  }
}
function _M0FPC14json20offset__to__position(input, offset) {
  let _tmp = 0;
  let _tmp$2 = 1;
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp;
    const line = _tmp$2;
    const column = _tmp$3;
    if (i < offset) {
      const _p = input.str.charCodeAt(input.start + i | 0);
      const _p$2 = 10;
      if (_p === _p$2) {
        _tmp = i + 1 | 0;
        _tmp$2 = line + 1 | 0;
        _tmp$3 = 0;
        continue;
      } else {
        _tmp = i + 1 | 0;
        _tmp$3 = column + 1 | 0;
        continue;
      }
    } else {
      return new _M0TPC14json8Position(line, column);
    }
  }
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGRPB4JsonE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  const _p = _M0MPC16string10StringView9get__char(ctx.input, offset);
  const _p$2 = 65533;
  return new _M0DTPC16result6ResultGRPB4JsonRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _p === -1 ? _p$2 : _p));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  const _p = _M0MPC16string10StringView9get__char(ctx.input, offset);
  const _p$2 = 65533;
  return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _p === -1 ? _p$2 : _p));
}
function _M0MPC14json12ParseContext21lex__skip__whitespace(ctx) {
  const rest = _M0MPC16string10StringView12view_2einner(ctx.input, ctx.offset, ctx.end_offset);
  const _data = rest.str;
  const _start = rest.start;
  const _end = _start + (rest.end - rest.start | 0) | 0;
  let _cursor = _start;
  let accept_state = -1;
  let match_end = -1;
  _L: {
    if (_cursor < _end) {
      _L$2: {
        const _p = _cursor;
        const next_char = _data.charCodeAt(_p);
        _cursor = _cursor + 1 | 0;
        if (next_char < 13) {
          if (next_char >= 9 && next_char <= 10) {
            break _L$2;
          } else {
            break _L;
          }
        } else {
          if (next_char > 13) {
            if (next_char === 32) {
              break _L$2;
            } else {
              break _L;
            }
          } else {
            break _L$2;
          }
        }
      }
      while (true) {
        accept_state = 0;
        match_end = _cursor;
        if (_cursor < _end) {
          _L$3: {
            const _p = _cursor;
            const next_char = _data.charCodeAt(_p);
            _cursor = _cursor + 1 | 0;
            if (next_char < 13) {
              if (next_char >= 9 && next_char <= 10) {
                break _L$3;
              } else {
                break _L;
              }
            } else {
              if (next_char > 13) {
                if (next_char === 32) {
                  break _L$3;
                } else {
                  break _L;
                }
              } else {
                break _L$3;
              }
            }
          }
          continue;
        } else {
          break _L;
        }
      }
    } else {
      break _L;
    }
  }
  if (accept_state === 0) {
    const next = _M0MPC16string6String4view(_data, match_end, _end);
    ctx.offset = ctx.end_offset - (next.end - next.start | 0) | 0;
    return;
  } else {
    return;
  }
}
function _M0MPC14json12ParseContext4make(input, max_nesting_depth) {
  return new _M0TPC14json12ParseContext(0, input, input.end - input.start | 0, max_nesting_depth);
}
function _M0MPC14json12ParseContext19expect__ascii__char(ctx, c) {
  if (ctx.offset < ctx.end_offset) {
    const _p = ctx.input;
    const _p$2 = ctx.offset;
    const c1 = _p.str.charCodeAt(_p.start + _p$2 | 0);
    ctx.offset = ctx.offset + 1 | 0;
    return c !== c1 ? _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1) : new _M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok(undefined);
  } else {
    return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0FPC14json12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC14json12checked__mulN6constrS1766;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  return BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient) ? undefined : BigInt.asUintN(64, a * b);
}
function _M0FPC14json23json__pow10__fast__path(exponent) {
  const _p = exponent & 31;
  $bound_check(_M0FPC14json12pow10__table, _p);
  return _M0FPC14json12pow10__table[_p];
}
function _M0MPC14json14JsonNumberScan17try__fast__double(self) {
  if (BigInt.asUintN(64, self.mantissa) === BigInt.asUintN(64, 0n)) {
    return new _M0DTPC16option6OptionGdE4Some(self.negative ? -0 : 0);
  }
  if (self.many_digits || (BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 18446744073709551594n) || (BigInt.asIntN(64, self.exponent) > BigInt.asIntN(64, 37n) || BigInt.asUintN(64, self.mantissa) > BigInt.asUintN(64, 9007199254740992n)))) {
    return _M0DTPC16option6OptionGdE4None__;
  }
  let value;
  if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, 22n)) {
    const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
    value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC14json23json__pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC14json23json__pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
  } else {
    const shift = BigInt.asUintN(64, self.exponent - 22n);
    const _tmp = self.mantissa;
    const _p = Number(BigInt.asIntN(32, shift)) | 0;
    $bound_check(_M0FPC14json17int__pow10__table, _p);
    const _bind = _M0FPC14json12checked__mul(_tmp, _M0FPC14json17int__pow10__table[_p]);
    let mantissa;
    if (_bind === undefined) {
      return _M0DTPC16option6OptionGdE4None__;
    } else {
      const _Some = _bind;
      mantissa = _Some;
    }
    if (BigInt.asUintN(64, mantissa) > BigInt.asUintN(64, 9007199254740992n)) {
      return _M0DTPC16option6OptionGdE4None__;
    }
    value = $f64_convert_i64_u(BigInt.asUintN(64, mantissa)) * _M0FPC14json23json__pow10__fast__path(22);
  }
  return new _M0DTPC16option6OptionGdE4Some(self.negative ? -value : value);
}
function _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end) {
  const _p = ctx.input;
  const _p$2 = _p.str.charCodeAt(_p.start + start | 0);
  const _p$3 = 45;
  const negative = _p$2 === _p$3;
  const number_start = negative ? start + 1 | 0 : start;
  let _tmp = number_start;
  let _tmp$2 = 0n;
  while (true) {
    const i = _tmp;
    const acc = _tmp$2;
    if (i >= end) {
      const value = negative ? BigInt.asUintN(64, -acc) : acc;
      return { _0: $f64_convert_i64(BigInt.asIntN(64, value)), _1: undefined };
    }
    const _p$4 = ctx.input;
    const digit = BigInt.asUintN(64, BigInt(_p$4.str.charCodeAt(_p$4.start + i | 0) - 48 | 0));
    if (10n === 0n) {
      $panic();
    }
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, BigInt.asUintN(64, BigInt.asIntN(64, BigInt.asUintN(64, 9007199254740991n - digit)) / BigInt.asIntN(64, 10n)))) {
      const s = _M0MPC16string10StringView12view_2einner(ctx.input, start, end);
      return negative ? { _0: _M0FPC16double13neg__infinity, _1: s } : { _0: _M0FPC16double8infinity, _1: s };
    }
    _tmp = i + 1 | 0;
    _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + digit);
    continue;
  }
}
function _M0MPC14json12ParseContext18scan__json__number(ctx, start, end) {
  const _p = ctx.input;
  const _p$2 = _p.str.charCodeAt(_p.start + start | 0);
  const _p$3 = 45;
  const negative = _p$2 === _p$3;
  let has_decimal = false;
  let has_exponent = false;
  let exponent_negative = false;
  let exponent_part = 0n;
  let fractional_digits = 0;
  let mantissa = 0n;
  let significant_digits = 0;
  let seen_nonzero = false;
  let _tmp = negative ? start + 1 | 0 : start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _p$4 = ctx.input;
      const c = _p$4.str.charCodeAt(_p$4.start + i | 0);
      if (c >= 48 && c <= 57) {
        const digit = c - 48 | 0;
        if (has_exponent) {
          if (BigInt.asIntN(64, exponent_part) < BigInt.asIntN(64, 100000n)) {
            const next_exponent = BigInt.asUintN(64, BigInt.asUintN(64, exponent_part * 10n) + BigInt.asUintN(64, BigInt(digit)));
            exponent_part = BigInt.asIntN(64, next_exponent) > BigInt.asIntN(64, 100000n) ? 100000n : next_exponent;
          }
        } else {
          if (has_decimal) {
            fractional_digits = fractional_digits + 1 | 0;
          }
          if (digit !== 0 || seen_nonzero) {
            seen_nonzero = true;
            significant_digits = significant_digits + 1 | 0;
            if (significant_digits <= 19) {
              mantissa = BigInt.asUintN(64, BigInt.asUintN(64, mantissa * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0)));
            }
          }
        }
      } else {
        const _p$5 = 46;
        if (c === _p$5) {
          has_decimal = true;
        } else {
          let _tmp$2;
          const _p$6 = 101;
          if (c === _p$6) {
            _tmp$2 = true;
          } else {
            const _p$7 = 69;
            _tmp$2 = c === _p$7;
          }
          if (_tmp$2) {
            has_exponent = true;
            if ((i + 1 | 0) < end) {
              const _p$7 = ctx.input;
              const _p$8 = i + 1 | 0;
              const next = _p$7.str.charCodeAt(_p$7.start + _p$8 | 0);
              const _p$9 = 45;
              if (next === _p$9) {
                exponent_negative = true;
              }
            }
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const exponent_part$2 = exponent_negative ? BigInt.asUintN(64, -exponent_part) : exponent_part;
  return new _M0TPC14json14JsonNumberScan(negative, !has_decimal && !has_exponent, mantissa, BigInt.asUintN(64, exponent_part$2 - BigInt.asUintN(64, BigInt(fractional_digits))), significant_digits > 19);
}
function _M0MPC14json12ParseContext16lex__number__end(ctx, start, end) {
  const scan = _M0MPC14json12ParseContext18scan__json__number(ctx, start, end);
  if (scan.is_integer) {
    if (!scan.many_digits && (BigInt.asUintN(64, scan.exponent) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, scan.mantissa) <= BigInt.asUintN(64, 9007199254740991n))) {
      const v = scan.mantissa;
      const signed = scan.negative ? BigInt.asUintN(64, -v) : v;
      return { _0: $f64_convert_i64(BigInt.asIntN(64, signed)), _1: undefined };
    }
    return _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end);
  }
  const _bind = _M0MPC14json14JsonNumberScan17try__fast__double(scan);
  if (_bind.$tag === 1) {
    const _Some = _bind;
    const _d = _Some._0;
    return { _0: _d, _1: undefined };
  } else {
    const s = _M0MPC16string10StringView12view_2einner(ctx.input, start, end);
    let parsed_double;
    let _try_err;
    _L: {
      _L$2: {
        const _bind$2 = _M0FPC28internal7strconv13parse__double(s);
        let _tmp;
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _tmp = _ok._0;
        } else {
          const _err = _bind$2;
          _try_err = _err._0;
          break _L$2;
        }
        parsed_double = new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_tmp);
        break _L;
      }
      parsed_double = new _M0DTPC16result6ResultGdRPC15error5ErrorE3Err(_try_err);
    }
    if (parsed_double.$tag === 1) {
      const _Ok = parsed_double;
      const _d = _Ok._0;
      return { _0: _d, _1: undefined };
    } else {
      return scan.negative ? { _0: _M0FPC16double13neg__infinity, _1: s } : { _0: _M0FPC16double8infinity, _1: s };
    }
  }
}
function _M0MPC14json12ParseContext10read__char(ctx) {
  if (ctx.offset < ctx.end_offset) {
    const _p = ctx.input;
    const _p$2 = ctx.offset;
    const c1 = _p.str.charCodeAt(_p.start + _p$2 | 0);
    ctx.offset = ctx.offset + 1 | 0;
    if (c1 >= 55296 && c1 <= 56319) {
      if (ctx.offset < ctx.end_offset) {
        const _p$3 = ctx.input;
        const _p$4 = ctx.offset;
        const c2 = _p$3.str.charCodeAt(_p$3.start + _p$4 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          ctx.offset = ctx.offset + 1 | 0;
          const c3 = ((c1 << 10) + c2 | 0) - 56613888 | 0;
          return c3;
        }
      }
    }
    return c1;
  } else {
    return -1;
  }
}
function _M0MPC14json12ParseContext31lex__decimal__exponent__integer(ctx, start) {
  while (true) {
    const _bind = _M0MPC14json12ParseContext10read__char(ctx);
    if (_bind === -1) {
      return _M0MPC14json12ParseContext16lex__number__end(ctx, start, ctx.offset);
    } else {
      const _Some = _bind;
      const _c = _Some;
      if (_c >= 48 && _c <= 57) {
        continue;
      }
      ctx.offset = ctx.offset - 1 | 0;
      return _M0MPC14json12ParseContext16lex__number__end(ctx, start, ctx.offset);
    }
  }
}
function _M0MPC14json12ParseContext28lex__decimal__exponent__sign(ctx, start) {
  const _bind = _M0MPC14json12ParseContext10read__char(ctx);
  if (_bind === -1) {
    return new _M0DTPC16result6ResultGUdORPC16string10StringViewERPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  } else {
    const _Some = _bind;
    const _c = _Some;
    if (_c >= 48 && _c <= 57) {
      return new _M0DTPC16result6ResultGUdORPC16string10StringViewERPC14json10ParseErrorE2Ok(_M0MPC14json12ParseContext31lex__decimal__exponent__integer(ctx, start));
    }
    ctx.offset = ctx.offset - 1 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGRPB4JsonE(ctx, 0);
  }
}
function _M0MPC14json12ParseContext22lex__decimal__exponent(ctx, start) {
  _L: {
    const _bind = _M0MPC14json12ParseContext10read__char(ctx);
    if (_bind === -1) {
      return new _M0DTPC16result6ResultGUdORPC16string10StringViewERPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    } else {
      const _Some = _bind;
      const _x = _Some;
      switch (_x) {
        case 43: {
          break _L;
        }
        case 45: {
          break _L;
        }
        default: {
          if (_x >= 48 && _x <= 57) {
            return new _M0DTPC16result6ResultGUdORPC16string10StringViewERPC14json10ParseErrorE2Ok(_M0MPC14json12ParseContext31lex__decimal__exponent__integer(ctx, start));
          }
          ctx.offset = ctx.offset - 1 | 0;
          return _M0MPC14json12ParseContext21invalid__char_2einnerGRPB4JsonE(ctx, 0);
        }
      }
    }
  }
  const _bind = _M0MPC14json12ParseContext28lex__decimal__exponent__sign(ctx, start);
  let _tmp;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _tmp = _ok._0;
  } else {
    return _bind;
  }
  return new _M0DTPC16result6ResultGUdORPC16string10StringViewERPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext22lex__decimal__fraction(ctx, start) {
  let _tmp;
  _L: while (true) {
    _L$2: {
      const _bind = _M0MPC14json12ParseContext10read__char(ctx);
      if (_bind === -1) {
        return new _M0DTPC16result6ResultGUdORPC16string10StringViewERPC14json10ParseErrorE2Ok(_M0MPC14json12ParseContext16lex__number__end(ctx, start, ctx.offset));
      } else {
        const _Some = _bind;
        const _x = _Some;
        switch (_x) {
          case 101: {
            break _L$2;
          }
          case 69: {
            break _L$2;
          }
          default: {
            if (_x >= 48 && _x <= 57) {
              continue _L;
            }
            ctx.offset = ctx.offset - 1 | 0;
            return new _M0DTPC16result6ResultGUdORPC16string10StringViewERPC14json10ParseErrorE2Ok(_M0MPC14json12ParseContext16lex__number__end(ctx, start, ctx.offset));
          }
        }
      }
    }
    const _bind = _M0MPC14json12ParseContext22lex__decimal__exponent(ctx, start);
    let _tmp$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp$2 = _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGUdORPC16string10StringViewERPC14json10ParseErrorE2Ok(_tmp$2);
  }
  return new _M0DTPC16result6ResultGUdORPC16string10StringViewERPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext19lex__decimal__point(ctx, start) {
  const _bind = _M0MPC14json12ParseContext10read__char(ctx);
  if (_bind === -1) {
    return new _M0DTPC16result6ResultGUdORPC16string10StringViewERPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  } else {
    const _Some = _bind;
    const _c = _Some;
    return _c >= 48 && _c <= 57 ? _M0MPC14json12ParseContext22lex__decimal__fraction(ctx, start) : _M0MPC14json12ParseContext21invalid__char_2einnerGRPB4JsonE(ctx, -1);
  }
}
function _M0MPC14json12ParseContext21lex__decimal__integer(ctx, start) {
  let _tmp;
  _L: while (true) {
    _L$2: {
      const _bind = _M0MPC14json12ParseContext10read__char(ctx);
      if (_bind === -1) {
        return new _M0DTPC16result6ResultGUdORPC16string10StringViewERPC14json10ParseErrorE2Ok(_M0MPC14json12ParseContext16lex__number__end(ctx, start, ctx.offset));
      } else {
        const _Some = _bind;
        const _x = _Some;
        switch (_x) {
          case 46: {
            const _bind$2 = _M0MPC14json12ParseContext19lex__decimal__point(ctx, start);
            let _tmp$2;
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _tmp$2 = _ok._0;
            } else {
              return _bind$2;
            }
            return new _M0DTPC16result6ResultGUdORPC16string10StringViewERPC14json10ParseErrorE2Ok(_tmp$2);
          }
          case 101: {
            break _L$2;
          }
          case 69: {
            break _L$2;
          }
          default: {
            if (_x >= 48 && _x <= 57) {
              continue _L;
            }
            ctx.offset = ctx.offset - 1 | 0;
            return new _M0DTPC16result6ResultGUdORPC16string10StringViewERPC14json10ParseErrorE2Ok(_M0MPC14json12ParseContext16lex__number__end(ctx, start, ctx.offset));
          }
        }
      }
    }
    const _bind = _M0MPC14json12ParseContext22lex__decimal__exponent(ctx, start);
    let _tmp$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp$2 = _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGUdORPC16string10StringViewERPC14json10ParseErrorE2Ok(_tmp$2);
  }
  return new _M0DTPC16result6ResultGUdORPC16string10StringViewERPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext16lex__hex__digits(ctx, n) {
  let _tmp;
  let _tmp$2 = 0;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$2;
    const r = _tmp$3;
    if (_ < n) {
      const _bind = _M0MPC14json12ParseContext10read__char(ctx);
      if (_bind === -1) {
        return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
      } else {
        const _Some = _bind;
        const _c = _Some;
        if (_c >= 65) {
          const d = ((_c & ~32) - 65 | 0) + 10 | 0;
          if (d > 15) {
            const _bind$2 = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _ok._0;
            } else {
              return _bind$2;
            }
          }
          _tmp$2 = _ + 1 | 0;
          _tmp$3 = r << 4 | d;
          continue;
        } else {
          if (_c >= 48) {
            const d = _c - 48 | 0;
            if (d > 9) {
              const _bind$2 = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                _ok._0;
              } else {
                return _bind$2;
              }
            }
            _tmp$2 = _ + 1 | 0;
            _tmp$3 = r << 4 | d;
            continue;
          } else {
            const _bind$2 = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _ok._0;
            } else {
              return _bind$2;
            }
          }
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      _tmp = r;
      break;
    }
  }
  return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext17lex__string__slowN5flushS320(_env, end) {
  const ctx = _env._2;
  const buf = _env._1;
  const start = _env._0;
  if (start.val > 0 && end > start.val) {
    _M0IPB13StringBuilderPB6Logger11write__view(buf, _M0MPC16string10StringView11sub_2einner(ctx.input, start.val, end));
    return;
  } else {
    return;
  }
}
function _M0MPC14json12ParseContext17lex__string__slow(ctx) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(0);
  const start = new _M0TPB8MutLocalGiE(ctx.offset);
  const _env = { _0: start, _1: buf, _2: ctx };
  _L: while (true) {
    _L$2: {
      _L$3: {
        const _bind = _M0MPC14json12ParseContext10read__char(ctx);
        if (_bind === -1) {
          return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
        } else {
          const _Some = _bind;
          const _x = _Some;
          switch (_x) {
            case 34: {
              _M0MPC14json12ParseContext17lex__string__slowN5flushS320(_env, ctx.offset - 1 | 0);
              break _L;
            }
            case 10: {
              break _L$3;
            }
            case 13: {
              break _L$3;
            }
            case 92: {
              _M0MPC14json12ParseContext17lex__string__slowN5flushS320(_env, ctx.offset - 1 | 0);
              const _bind$2 = _M0MPC14json12ParseContext10read__char(ctx);
              if (_bind$2 === -1) {
                return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
              } else {
                const _Some$2 = _bind$2;
                const _x$2 = _Some$2;
                switch (_x$2) {
                  case 98: {
                    _M0IPB13StringBuilderPB6Logger11write__char(buf, 8);
                    break;
                  }
                  case 102: {
                    _M0IPB13StringBuilderPB6Logger11write__char(buf, 12);
                    break;
                  }
                  case 110: {
                    _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
                    break;
                  }
                  case 114: {
                    _M0IPB13StringBuilderPB6Logger11write__char(buf, 13);
                    break;
                  }
                  case 116: {
                    _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
                    break;
                  }
                  case 34: {
                    _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
                    break;
                  }
                  case 92: {
                    _M0IPB13StringBuilderPB6Logger11write__char(buf, 92);
                    break;
                  }
                  case 47: {
                    _M0IPB13StringBuilderPB6Logger11write__char(buf, 47);
                    break;
                  }
                  case 117: {
                    const _bind$3 = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
                    let c;
                    if (_bind$3.$tag === 1) {
                      const _ok = _bind$3;
                      c = _ok._0;
                    } else {
                      return _bind$3;
                    }
                    _M0IPB13StringBuilderPB6Logger11write__char(buf, c);
                    break;
                  }
                  default: {
                    const _bind$4 = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
                    if (_bind$4.$tag === 1) {
                      const _ok = _bind$4;
                      _ok._0;
                    } else {
                      return _bind$4;
                    }
                  }
                }
              }
              start.val = ctx.offset;
              break;
            }
            default: {
              if (_x < 32) {
                const _bind$3 = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
                if (_bind$3.$tag === 1) {
                  const _ok = _bind$3;
                  _ok._0;
                } else {
                  return _bind$3;
                }
              } else {
                continue _L;
              }
            }
          }
        }
        break _L$2;
      }
      const _bind = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(buf.val);
}
function _M0MPC14json12ParseContext11lex__string(ctx) {
  const string_start = ctx.offset;
  let _tmp = string_start;
  while (true) {
    const i = _tmp;
    if (i < ctx.end_offset) {
      const _p = ctx.input;
      const c = _p.str.charCodeAt(_p.start + i | 0);
      const _p$2 = 34;
      if (c === _p$2) {
        ctx.offset = i + 1 | 0;
        return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_M0MPC16string10StringView9to__owned(_M0MPC16string10StringView12view_2einner(ctx.input, string_start, i)));
      } else {
        const _p$3 = 92;
        if (c === _p$3) {
          const _bind = _M0MPC14json12ParseContext17lex__string__slow(ctx);
          let _tmp$2;
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _tmp$2 = _ok._0;
          } else {
            return _bind;
          }
          return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_tmp$2);
        } else {
          let _tmp$2;
          const _p$4 = 10;
          if (c === _p$4) {
            _tmp$2 = true;
          } else {
            let _tmp$3;
            const _p$5 = 13;
            if (c === _p$5) {
              _tmp$3 = true;
            } else {
              _tmp$3 = c < 32;
            }
            _tmp$2 = _tmp$3;
          }
          if (_tmp$2) {
            ctx.offset = i + 1 | 0;
            const _bind = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
            if (_bind.$tag === 1) {
              const _ok = _bind;
              _ok._0;
            } else {
              return _bind;
            }
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
}
function _M0MPC14json12ParseContext9lex__zero(ctx, start) {
  _L: {
    const _bind = _M0MPC14json12ParseContext10read__char(ctx);
    if (_bind === -1) {
      return new _M0DTPC16result6ResultGUdORPC16string10StringViewERPC14json10ParseErrorE2Ok(_M0MPC14json12ParseContext16lex__number__end(ctx, start, ctx.offset));
    } else {
      const _Some = _bind;
      const _x = _Some;
      switch (_x) {
        case 46: {
          return _M0MPC14json12ParseContext19lex__decimal__point(ctx, start);
        }
        case 101: {
          break _L;
        }
        case 69: {
          break _L;
        }
        default: {
          if (_x >= 48 && _x <= 57) {
            ctx.offset = ctx.offset - 1 | 0;
            const _bind$2 = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, 0);
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _ok._0;
            } else {
              return _bind$2;
            }
          }
          ctx.offset = ctx.offset - 1 | 0;
          return new _M0DTPC16result6ResultGUdORPC16string10StringViewERPC14json10ParseErrorE2Ok(_M0MPC14json12ParseContext16lex__number__end(ctx, start, ctx.offset));
        }
      }
    }
  }
  return _M0MPC14json12ParseContext22lex__decimal__exponent(ctx, start);
}
function _M0MPC14json12ParseContext10lex__value(ctx, allow_rbracket) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  const _bind = _M0MPC14json12ParseContext10read__char(ctx);
  if (_bind === -1) {
    return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  } else {
    const _Some = _bind;
    const _x = _Some;
    if (_x === 123) {
      return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(_M0DTPC14json5Token6LBrace__);
    } else {
      if (_x === 91) {
        return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(_M0DTPC14json5Token8LBracket__);
      } else {
        if (_x === 93) {
          if (allow_rbracket) {
            return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(_M0DTPC14json5Token8RBracket__);
          } else {
            return _M0MPC14json12ParseContext21invalid__char_2einnerGRPB4JsonE(ctx, -1);
          }
        } else {
          if (_x === 110) {
            const _bind$2 = _M0MPC14json12ParseContext19expect__ascii__char(ctx, 117);
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _ok._0;
            } else {
              return _bind$2;
            }
            const _bind$3 = _M0MPC14json12ParseContext19expect__ascii__char(ctx, 108);
            if (_bind$3.$tag === 1) {
              const _ok = _bind$3;
              _ok._0;
            } else {
              return _bind$3;
            }
            const _bind$4 = _M0MPC14json12ParseContext19expect__ascii__char(ctx, 108);
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _ok._0;
            } else {
              return _bind$4;
            }
            return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(_M0DTPC14json5Token4Null__);
          } else {
            if (_x === 116) {
              const _bind$2 = _M0MPC14json12ParseContext19expect__ascii__char(ctx, 114);
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                _ok._0;
              } else {
                return _bind$2;
              }
              const _bind$3 = _M0MPC14json12ParseContext19expect__ascii__char(ctx, 117);
              if (_bind$3.$tag === 1) {
                const _ok = _bind$3;
                _ok._0;
              } else {
                return _bind$3;
              }
              const _bind$4 = _M0MPC14json12ParseContext19expect__ascii__char(ctx, 101);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                return _bind$4;
              }
              return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(_M0DTPC14json5Token4True__);
            } else {
              if (_x === 102) {
                const _bind$2 = _M0MPC14json12ParseContext19expect__ascii__char(ctx, 97);
                if (_bind$2.$tag === 1) {
                  const _ok = _bind$2;
                  _ok._0;
                } else {
                  return _bind$2;
                }
                const _bind$3 = _M0MPC14json12ParseContext19expect__ascii__char(ctx, 108);
                if (_bind$3.$tag === 1) {
                  const _ok = _bind$3;
                  _ok._0;
                } else {
                  return _bind$3;
                }
                const _bind$4 = _M0MPC14json12ParseContext19expect__ascii__char(ctx, 115);
                if (_bind$4.$tag === 1) {
                  const _ok = _bind$4;
                  _ok._0;
                } else {
                  return _bind$4;
                }
                const _bind$5 = _M0MPC14json12ParseContext19expect__ascii__char(ctx, 101);
                if (_bind$5.$tag === 1) {
                  const _ok = _bind$5;
                  _ok._0;
                } else {
                  return _bind$5;
                }
                return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(_M0DTPC14json5Token5False__);
              } else {
                if (_x === 45) {
                  const _bind$2 = _M0MPC14json12ParseContext10read__char(ctx);
                  if (_bind$2 === -1) {
                    return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
                  } else {
                    const _Some$2 = _bind$2;
                    const _x$2 = _Some$2;
                    if (_x$2 === 48) {
                      const _bind$3 = _M0MPC14json12ParseContext9lex__zero(ctx, ctx.offset - 2 | 0);
                      let _bind$4;
                      if (_bind$3.$tag === 1) {
                        const _ok = _bind$3;
                        _bind$4 = _ok._0;
                      } else {
                        return _bind$3;
                      }
                      const _n = _bind$4._0;
                      const _repr = _bind$4._1;
                      return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(new _M0DTPC14json5Token6Number(_n, _M0MPC16option6Option3mapGRPC16string10StringViewsE(_repr, (repr) => _M0MPC16string10StringView9to__owned(repr))));
                    } else {
                      if (_x$2 >= 49 && _x$2 <= 57) {
                        const _bind$3 = _M0MPC14json12ParseContext21lex__decimal__integer(ctx, ctx.offset - 2 | 0);
                        let _bind$4;
                        if (_bind$3.$tag === 1) {
                          const _ok = _bind$3;
                          _bind$4 = _ok._0;
                        } else {
                          return _bind$3;
                        }
                        const _n = _bind$4._0;
                        const _repr = _bind$4._1;
                        return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(new _M0DTPC14json5Token6Number(_n, _M0MPC16option6Option3mapGRPC16string10StringViewsE(_repr, (repr) => _M0MPC16string10StringView9to__owned(repr))));
                      }
                      return _M0MPC14json12ParseContext21invalid__char_2einnerGRPB4JsonE(ctx, -1);
                    }
                  }
                } else {
                  if (_x === 48) {
                    const _bind$2 = _M0MPC14json12ParseContext9lex__zero(ctx, ctx.offset - 1 | 0);
                    let _bind$3;
                    if (_bind$2.$tag === 1) {
                      const _ok = _bind$2;
                      _bind$3 = _ok._0;
                    } else {
                      return _bind$2;
                    }
                    const _n = _bind$3._0;
                    const _repr = _bind$3._1;
                    return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(new _M0DTPC14json5Token6Number(_n, _M0MPC16option6Option3mapGRPC16string10StringViewsE(_repr, (repr) => _M0MPC16string10StringView9to__owned(repr))));
                  } else {
                    if (_x >= 49 && _x <= 57) {
                      const _bind$2 = _M0MPC14json12ParseContext21lex__decimal__integer(ctx, ctx.offset - 1 | 0);
                      let _bind$3;
                      if (_bind$2.$tag === 1) {
                        const _ok = _bind$2;
                        _bind$3 = _ok._0;
                      } else {
                        return _bind$2;
                      }
                      const _n = _bind$3._0;
                      const _repr = _bind$3._1;
                      return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(new _M0DTPC14json5Token6Number(_n, _M0MPC16option6Option3mapGRPC16string10StringViewsE(_repr, (repr) => _M0MPC16string10StringView9to__owned(repr))));
                    } else {
                      if (_x === 34) {
                        const _bind$2 = _M0MPC14json12ParseContext11lex__string(ctx);
                        let s;
                        if (_bind$2.$tag === 1) {
                          const _ok = _bind$2;
                          s = _ok._0;
                        } else {
                          return _bind$2;
                        }
                        return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(new _M0DTPC14json5Token6String(s));
                      } else {
                        const _p = _x;
                        const shift = -(_p <= 65535 ? 1 : 2) | 0;
                        return _M0MPC14json12ParseContext21invalid__char_2einnerGRPB4JsonE(ctx, shift);
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}
function _M0MPC14json12ParseContext24lex__after__array__value(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  const _bind = _M0MPC14json12ParseContext10read__char(ctx);
  if (_bind === -1) {
    return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  } else {
    const _Some = _bind;
    const _x = _Some;
    switch (_x) {
      case 93: {
        return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(_M0DTPC14json5Token8RBracket__);
      }
      case 44: {
        return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(_M0DTPC14json5Token5Comma__);
      }
      default: {
        return _M0MPC14json12ParseContext21invalid__char_2einnerGRPB4JsonE(ctx, -1);
      }
    }
  }
}
function _M0MPC14json12ParseContext25lex__after__object__value(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  const _bind = _M0MPC14json12ParseContext10read__char(ctx);
  if (_bind === -1) {
    return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  } else {
    const _Some = _bind;
    const _x = _Some;
    switch (_x) {
      case 125: {
        return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(_M0DTPC14json5Token6RBrace__);
      }
      case 44: {
        return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(_M0DTPC14json5Token5Comma__);
      }
      default: {
        return _M0MPC14json12ParseContext21invalid__char_2einnerGRPB4JsonE(ctx, -1);
      }
    }
  }
}
function _M0MPC14json12ParseContext26lex__after__property__name(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  const _bind = _M0MPC14json12ParseContext10read__char(ctx);
  if (_bind === -1) {
    return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  } else {
    const _Some = _bind;
    const _x = _Some;
    if (_x === 58) {
      return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok(undefined);
    } else {
      return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
    }
  }
}
function _M0MPC14json12ParseContext19lex__property__name(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  const _bind = _M0MPC14json12ParseContext10read__char(ctx);
  if (_bind === -1) {
    return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  } else {
    const _Some = _bind;
    const _x = _Some;
    switch (_x) {
      case 125: {
        return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(_M0DTPC14json5Token6RBrace__);
      }
      case 34: {
        const _bind$2 = _M0MPC14json12ParseContext11lex__string(ctx);
        let s;
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          s = _ok._0;
        } else {
          return _bind$2;
        }
        return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(new _M0DTPC14json5Token6String(s));
      }
      default: {
        return _M0MPC14json12ParseContext21invalid__char_2einnerGRPB4JsonE(ctx, -1);
      }
    }
  }
}
function _M0MPC14json12ParseContext20lex__property__name2(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  const _bind = _M0MPC14json12ParseContext10read__char(ctx);
  if (_bind === -1) {
    return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  } else {
    const _Some = _bind;
    const _x = _Some;
    if (_x === 34) {
      const _bind$2 = _M0MPC14json12ParseContext11lex__string(ctx);
      let s;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        s = _ok._0;
      } else {
        return _bind$2;
      }
      return new _M0DTPC16result6ResultGRPC14json5TokenRPC14json10ParseErrorE2Ok(new _M0DTPC14json5Token6String(s));
    } else {
      return _M0MPC14json12ParseContext21invalid__char_2einnerGRPB4JsonE(ctx, -1);
    }
  }
}
function _M0MPC14json12ParseContext12parse__value(ctx) {
  const _bind = _M0MPC14json12ParseContext10lex__value(ctx, false);
  let tok;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    tok = _ok._0;
  } else {
    return _bind;
  }
  return _M0MPC14json12ParseContext13parse__value2(ctx, tok);
}
function _M0MPC14json12ParseContext13parse__value2(ctx, tok) {
  _L: {
    switch (tok.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGRPB4JsonRPC14json10ParseErrorE2Ok(_M0FPB4null);
      }
      case 1: {
        const _p = true;
        return new _M0DTPC16result6ResultGRPB4JsonRPC14json10ParseErrorE2Ok(_p ? _M0DTPB4Json4True__ : _M0DTPB4Json5False__);
      }
      case 2: {
        const _p$2 = false;
        return new _M0DTPC16result6ResultGRPB4JsonRPC14json10ParseErrorE2Ok(_p$2 ? _M0DTPB4Json4True__ : _M0DTPB4Json5False__);
      }
      case 3: {
        const _Number = tok;
        const _n = _Number._0;
        const _repr = _Number._1;
        return new _M0DTPC16result6ResultGRPB4JsonRPC14json10ParseErrorE2Ok(new _M0DTPB4Json6Number(_n, _repr));
      }
      case 4: {
        const _String = tok;
        const _s = _String._0;
        return new _M0DTPC16result6ResultGRPB4JsonRPC14json10ParseErrorE2Ok(new _M0DTPB4Json6String(_s));
      }
      case 5: {
        return _M0MPC14json12ParseContext13parse__object(ctx);
      }
      case 7: {
        return _M0MPC14json12ParseContext12parse__array(ctx);
      }
      case 8: {
        break _L;
      }
      case 6: {
        break _L;
      }
      default: {
        break _L;
      }
    }
  }
  return new _M0DTPC16result6ResultGRPB4JsonRPC14json10ParseErrorE2Ok(_M0FPC15abort5abortGRPB4JsonE("unreachable"));
}
function _M0MPC14json12ParseContext12parse__array(ctx) {
  if (ctx.remaining_available_depth <= 0) {
    return new _M0DTPC16result6ResultGRPB4JsonRPC14json10ParseErrorE3Err(_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded__);
  }
  ctx.remaining_available_depth = ctx.remaining_available_depth - 1 | 0;
  const vec = [];
  let _tmp;
  const _bind = _M0MPC14json12ParseContext10lex__value(ctx, true);
  let _tmp$2;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _tmp$2 = _ok._0;
  } else {
    return _bind;
  }
  let _tmp$3 = _tmp$2;
  _L: while (true) {
    const x = _tmp$3;
    if (x.$tag === 8) {
      ctx.remaining_available_depth = ctx.remaining_available_depth + 1 | 0;
      _tmp = new _M0DTPB4Json5Array(vec);
      break;
    } else {
      const _bind$2 = _M0MPC14json12ParseContext13parse__value2(ctx, x);
      let _tmp$4;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _tmp$4 = _ok._0;
      } else {
        return _bind$2;
      }
      _M0MPC15array5Array4pushGsE(vec, _tmp$4);
      const _bind$3 = _M0MPC14json12ParseContext24lex__after__array__value(ctx);
      let tok2;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        tok2 = _ok._0;
      } else {
        return _bind$3;
      }
      switch (tok2.$tag) {
        case 9: {
          const _bind$4 = _M0MPC14json12ParseContext10lex__value(ctx, false);
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            return _bind$4;
          }
          continue _L;
        }
        case 8: {
          ctx.remaining_available_depth = ctx.remaining_available_depth + 1 | 0;
          _tmp = new _M0DTPB4Json5Array(vec);
          break _L;
        }
        default: {
          _M0FPC15abort5abortGuE("unreachable");
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPB4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext13parse__object(ctx) {
  if (ctx.remaining_available_depth <= 0) {
    return new _M0DTPC16result6ResultGRPB4JsonRPC14json10ParseErrorE3Err(_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded__);
  }
  ctx.remaining_available_depth = ctx.remaining_available_depth - 1 | 0;
  const _bind = [];
  const map = _M0MPB3Map3MapGsRPB4JsonE(new _M0TPB9ArrayViewGUsRPB4JsonEE(_bind, 0, 0), undefined);
  let _tmp;
  const _bind$2 = _M0MPC14json12ParseContext19lex__property__name(ctx);
  let _tmp$2;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _tmp$2 = _ok._0;
  } else {
    return _bind$2;
  }
  let _tmp$3 = _tmp$2;
  _L: while (true) {
    const x = _tmp$3;
    switch (x.$tag) {
      case 6: {
        ctx.remaining_available_depth = ctx.remaining_available_depth + 1 | 0;
        _tmp = new _M0DTPB4Json6Object(map);
        break _L;
      }
      case 4: {
        const _String = x;
        const _name = _String._0;
        const _bind$3 = _M0MPC14json12ParseContext26lex__after__property__name(ctx);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0MPC14json12ParseContext12parse__value(ctx);
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        _M0MPB3Map3setGsRPB4JsonE(map, _name, _tmp$4);
        const _bind$5 = _M0MPC14json12ParseContext25lex__after__object__value(ctx);
        let _bind$6;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _bind$6 = _ok._0;
        } else {
          return _bind$5;
        }
        switch (_bind$6.$tag) {
          case 9: {
            const _bind$7 = _M0MPC14json12ParseContext20lex__property__name2(ctx);
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$3 = _ok._0;
            } else {
              return _bind$7;
            }
            continue _L;
          }
          case 6: {
            ctx.remaining_available_depth = ctx.remaining_available_depth + 1 | 0;
            _tmp = new _M0DTPB4Json6Object(map);
            break _L;
          }
          default: {
            _M0FPC15abort5abortGuE("unreachable");
          }
        }
        break;
      }
      default: {
        _M0FPC15abort5abortGuE("unreachable");
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPB4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0FPC14json13parse_2einner(input, max_nesting_depth) {
  const ctx = _M0MPC14json12ParseContext4make(input, max_nesting_depth);
  const _bind = _M0MPC14json12ParseContext12parse__value(ctx);
  let val;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    val = _ok._0;
  } else {
    return _bind;
  }
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return ctx.offset >= ctx.end_offset ? new _M0DTPC16result6ResultGRPB4JsonRPC14json10ParseErrorE2Ok(val) : _M0MPC14json12ParseContext21invalid__char_2einnerGRPB4JsonE(ctx, 0);
}
function _M0FP25aidui3src3get(j, key) {
  if (j.$tag === 6) {
    const _Object = j;
    const _obj = _Object._0;
    return _M0MPB3Map3getGsRPB4JsonE(_obj, key);
  } else {
    return undefined;
  }
}
function _M0FP25aidui3src7str__at(j, key) {
  const _bind = _M0FP25aidui3src3get(j, key);
  if (_bind === undefined) {
    return "";
  } else {
    const _Some = _bind;
    const _x = _Some;
    if (_x.$tag === 4) {
      const _String = _x;
      return _String._0;
    } else {
      return "";
    }
  }
}
function _M0FP25aidui3src7int__at(j, key) {
  const _bind = _M0FP25aidui3src3get(j, key);
  if (_bind === undefined) {
    return 0;
  } else {
    const _Some = _bind;
    const _x = _Some;
    if (_x.$tag === 3) {
      const _Number = _x;
      const _n = _Number._0;
      return _M0MPC16double6Double7to__int(_n);
    } else {
      return 0;
    }
  }
}
function _M0FP25aidui3src8bool__at(j, key) {
  const _bind = _M0FP25aidui3src3get(j, key);
  if (_bind === undefined) {
    return false;
  } else {
    const _Some = _bind;
    const _x = _Some;
    if (_x.$tag === 1) {
      return true;
    } else {
      return false;
    }
  }
}
function _M0FP25aidui3src7arr__at(j, key) {
  _L: {
    const _bind = _M0FP25aidui3src3get(j, key);
    if (_bind === undefined) {
      break _L;
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (_x.$tag === 5) {
        const _Array = _x;
        return _Array._0;
      } else {
        break _L;
      }
    }
  }
  return [];
}
function _M0FP25aidui3src5chars(s) {
  const cs = [];
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      _M0MPC15array5Array4pushGcE(cs, _decoded_char);
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return cs;
}
function _M0FP25aidui3src13append__value(line, extra) {
  const cs = _M0FP25aidui3src5chars(line);
  const n = cs.length;
  if (n > 0 && _M0MPC15array5Array2atGcE(cs, n - 1 | 0) === 13) {
    let body = "";
    let i = 0;
    while (true) {
      if (i < (n - 1 | 0)) {
        body = `${body}${_M0IPC14char4CharPB4Show10to__string(_M0MPC15array5Array2atGcE(cs, i))}`;
        i = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return `${body}${extra}\r`;
  }
  return `${line}${extra}`;
}
function _M0FP25aidui3src20sanitize__id__suffix(s) {
  let out = "";
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const _tmp$2 = out;
      let _tmp$3;
      _L$2: {
        _L$3: {
          switch (_decoded_char) {
            case 45: {
              break _L$3;
            }
            case 95: {
              break _L$3;
            }
            default: {
              _tmp$3 = _decoded_char >= 97 && _decoded_char <= 122 || (_decoded_char >= 65 && _decoded_char <= 90 || _decoded_char >= 48 && _decoded_char <= 57) ? _M0IPC14char4CharPB4Show10to__string(_decoded_char) : "";
            }
          }
          break _L$2;
        }
        _tmp$3 = _M0IPC14char4CharPB4Show10to__string(_decoded_char);
      }
      out = `${_tmp$2}${_tmp$3}`;
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP25aidui3src12split__lines(s) {
  const lines = [];
  let cur = "";
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 10) {
        _M0MPC15array5Array4pushGsE(lines, cur);
        cur = "";
      } else {
        cur = `${cur}${_M0IPC14char4CharPB4Show10to__string(_decoded_char)}`;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGsE(lines, cur);
  return lines;
}
function _M0FP25aidui3src12starts__with(s, prefix) {
  const sc = _M0FP25aidui3src5chars(s);
  const pc = _M0FP25aidui3src5chars(prefix);
  if (sc.length < pc.length) {
    return false;
  }
  let i = 0;
  while (true) {
    if (i < pc.length) {
      if (_M0MPC15array5Array2atGcE(sc, i) !== _M0MPC15array5Array2atGcE(pc, i)) {
        return false;
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FP25aidui3src21clone__yaml__identity(yaml, suffix) {
  const id_suffix = _M0FP25aidui3src20sanitize__id__suffix(suffix);
  const lines = _M0FP25aidui3src12split__lines(yaml);
  let did_case_id = false;
  let did_meta_name = false;
  let did_top_id = false;
  let did_top_name = false;
  let out = "";
  let first = true;
  const _bind = lines.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const l = lines[_];
      let rewritten = l;
      if (!did_case_id && _M0FP25aidui3src12starts__with(l, "  case_id:")) {
        rewritten = _M0FP25aidui3src13append__value(l, id_suffix);
        did_case_id = true;
      } else {
        if (!did_meta_name && _M0FP25aidui3src12starts__with(l, "  name:")) {
          rewritten = _M0FP25aidui3src13append__value(l, " (copy)");
          did_meta_name = true;
        } else {
          if (!did_top_id && _M0FP25aidui3src12starts__with(l, "id:")) {
            rewritten = _M0FP25aidui3src13append__value(l, id_suffix);
            did_top_id = true;
          } else {
            if (!did_top_name && _M0FP25aidui3src12starts__with(l, "name:")) {
              rewritten = _M0FP25aidui3src13append__value(l, " (copy)");
              did_top_name = true;
            }
          }
        }
      }
      if (first) {
        out = rewritten;
        first = false;
      } else {
        out = `${out}\n${rewritten}`;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP25aidui3src12json__escape(s) {
  let out = "";
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const _tmp$2 = out;
      let _tmp$3;
      switch (_decoded_char) {
        case 92: {
          _tmp$3 = "\\\\";
          break;
        }
        case 34: {
          _tmp$3 = "\\\"";
          break;
        }
        case 10: {
          _tmp$3 = "\\n";
          break;
        }
        case 13: {
          _tmp$3 = "\\r";
          break;
        }
        case 9: {
          _tmp$3 = "\\t";
          break;
        }
        default: {
          _tmp$3 = _M0IPC14char4CharPB4Show10to__string(_decoded_char);
        }
      }
      out = `${_tmp$2}${_tmp$3}`;
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP25aidui3src15set__meta__name(yaml, name) {
  if (name === "") {
    return yaml;
  }
  const quoted = `\"${_M0FP25aidui3src12json__escape(name)}\"`;
  const lines = _M0FP25aidui3src12split__lines(yaml);
  let did_meta = false;
  let did_top = false;
  let out = "";
  let first = true;
  const _bind = lines.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const l = lines[_];
      let rewritten = l;
      if (!did_meta && _M0FP25aidui3src12starts__with(l, "  name:")) {
        rewritten = `  name: ${quoted}`;
        did_meta = true;
      } else {
        if (!did_top && _M0FP25aidui3src12starts__with(l, "name:")) {
          rewritten = `name: ${quoted}`;
          did_top = true;
        }
      }
      if (first) {
        out = rewritten;
        first = false;
      } else {
        out = `${out}\n${rewritten}`;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP25aidui3src6id__in(ids, target) {
  const _bind = ids.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const id = ids[_];
      if (id === target) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP25aidui3src14next__free__id(plans_json, desired) {
  let ids;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(plans_json, 0, plans_json.length), 1024);
      let root;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        root = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      const out = [];
      const _bind$2 = _M0FP25aidui3src7arr__at(root, "plans");
      const _bind$3 = _bind$2.length;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$3) {
          const p = _bind$2[_];
          _M0MPC15array5Array4pushGsE(out, _M0FP25aidui3src7str__at(p, "id"));
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      ids = out;
      break _L;
    }
    ids = [];
  }
  if (!_M0FP25aidui3src6id__in(ids, desired)) {
    return desired;
  }
  let n = 2;
  let candidate = `${desired}-${_M0MPC13int3Int18to__string_2einner(n, 10)}`;
  while (true) {
    if (_M0FP25aidui3src6id__in(ids, candidate)) {
      n = n + 1 | 0;
      candidate = `${desired}-${_M0MPC13int3Int18to__string_2einner(n, 10)}`;
      continue;
    } else {
      break;
    }
  }
  return candidate;
}
function _M0FP25aidui3src13strip__prefix(s, prefix) {
  if (!_M0FP25aidui3src12starts__with(s, prefix)) {
    return s;
  }
  const cs = _M0FP25aidui3src5chars(s);
  const pl = _M0FP25aidui3src5chars(prefix).length;
  let out = "";
  let i = pl;
  while (true) {
    if (i < cs.length) {
      out = `${out}${_M0IPC14char4CharPB4Show10to__string(_M0MPC15array5Array2atGcE(cs, i))}`;
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP25aidui3src13clone__suffix(plans_json, base_id) {
  const free = _M0FP25aidui3src14next__free__id(plans_json, `${base_id}-copy`);
  return _M0FP25aidui3src13strip__prefix(free, base_id);
}
function _M0FP25aidui3src14read__case__id(yaml) {
  const _bind = _M0FP25aidui3src12split__lines(yaml);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const l = _bind[_];
      if (_M0FP25aidui3src12starts__with(l, "  case_id:")) {
        const cs = _M0FP25aidui3src5chars(l);
        let i = 10;
        while (true) {
          if (i < cs.length && _M0MPC15array5Array2atGcE(cs, i) === 32) {
            i = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        let v = "";
        while (true) {
          if (i < cs.length && _M0MPC15array5Array2atGcE(cs, i) !== 13) {
            v = `${v}${_M0IPC14char4CharPB4Show10to__string(_M0MPC15array5Array2atGcE(cs, i))}`;
            i = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return v;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return "";
}
function _M0FP25aidui3src3esc(s) {
  let out = "";
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const _tmp$2 = out;
      let _tmp$3;
      switch (_decoded_char) {
        case 38: {
          _tmp$3 = "&amp;";
          break;
        }
        case 60: {
          _tmp$3 = "&lt;";
          break;
        }
        case 62: {
          _tmp$3 = "&gt;";
          break;
        }
        case 34: {
          _tmp$3 = "&quot;";
          break;
        }
        case 39: {
          _tmp$3 = "&#39;";
          break;
        }
        default: {
          _tmp$3 = _M0IPC14char4CharPB4Show10to__string(_decoded_char);
        }
      }
      out = `${_tmp$2}${_tmp$3}`;
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP25aidui3src16validating__html() {
  return "<div class=\"text-muted small d-flex align-items-center\" aria-busy=\"true\"><div class=\"spinner-border spinner-border-sm me-2\" aria-hidden=\"true\"></div>validating…</div>";
}
function _M0FP25aidui3src9warn__box(msg) {
  return `<div class=\"alert alert-warning\">${_M0FP25aidui3src3esc(msg)}</div>`;
}
function _M0FP25aidui3src14error__message(body) {
  let root;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(body, 0, body.length), 1024);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        root = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return "";
  }
  return _M0FP25aidui3src7str__at(root, "error");
}
function _M0FP25aidui3src11error__html(status, body) {
  const detail = _M0FP25aidui3src14error__message(body);
  const headline = status === 0 ? "Network error" : `Request failed (HTTP ${_M0IPC13int3IntPB4Show10to__string(status)})`;
  let msg;
  const _p = "";
  if (!(detail === _p)) {
    msg = detail;
  } else {
    msg = status === 0 ? "Could not reach the server. Check that it is running and try again." : "The server returned an error.";
  }
  return `<div class=\"alert alert-danger\" role=\"alert\"><strong>${_M0FP25aidui3src3esc(headline)}:</strong> ${_M0FP25aidui3src3esc(msg)}</div>`;
}
function _M0FP25aidui3src16body__has__error(body) {
  const _p = _M0FP25aidui3src14error__message(body);
  const _p$2 = "";
  return !(_p === _p$2);
}
function _M0FP25aidui3src13status__badge(status) {
  let cls;
  switch (status) {
    case "active": {
      cls = "text-bg-success";
      break;
    }
    case "draft": {
      cls = "text-bg-secondary";
      break;
    }
    case "archived": {
      cls = "text-bg-dark border border-secondary";
      break;
    }
    default: {
      cls = "text-bg-info";
    }
  }
  return `<span class=\"badge ${cls}\">${_M0FP25aidui3src3esc(status)}</span>`;
}
function _M0FP25aidui3src11status__cue(cls, glyph, text) {
  return `<span class=\"badge ${cls}\"><span aria-hidden=\"true\">${glyph} </span><span>${_M0FP25aidui3src3esc(text)}</span></span>`;
}
function _M0FP25aidui3src14facts__summary(f) {
  const computable = _M0FP25aidui3src8bool__at(f, "computable");
  if (!computable) {
    return `<span class=\"text-muted small me-2\">— · — GPU · — servers · — switches</span>${_M0FP25aidui3src11status__cue("text-bg-warning", "⚠", "not computable")}`;
  }
  const topo = _M0FP25aidui3src7str__at(f, "topology");
  const gpu = _M0MPC13int3Int18to__string_2einner(_M0FP25aidui3src7int__at(f, "gpu_count"), 10);
  const srv = _M0MPC13int3Int18to__string_2einner(_M0FP25aidui3src7int__at(f, "server_total"), 10);
  const sw = _M0MPC13int3Int18to__string_2einner(_M0FP25aidui3src7int__at(f, "switch_total"), 10);
  const validity = _M0FP25aidui3src8bool__at(f, "is_valid") ? _M0FP25aidui3src11status__cue("text-bg-success", "✓", "Valid") : _M0FP25aidui3src11status__cue("text-bg-danger", "✗", "Invalid");
  return `<span class=\"text-muted small me-2\">${_M0FP25aidui3src3esc(topo)} · ${gpu} GPU · ${srv} servers · ${sw} switches</span>${validity}`;
}
function _M0FP25aidui3src13loading__html(label) {
  return `<div class=\"text-center text-muted py-5\" role=\"status\" aria-live=\"polite\" aria-busy=\"true\"><div class=\"spinner-border\" aria-hidden=\"true\"></div><p class=\"mt-3 mb-0\">${_M0FP25aidui3src3esc(label)}</p></div>`;
}
function _M0FP25aidui3src16plan__list__html(plans_json) {
  let root;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(plans_json, 0, plans_json.length), 1024);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        root = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return _M0FP25aidui3src9warn__box("Could not parse plan list.");
  }
  const plans = _M0FP25aidui3src7arr__at(root, "plans");
  if (plans.length === 0) {
    return "<div class=\"d-flex justify-content-between align-items-center mb-3\"><h2 class=\"h4 mb-0\">Topology Plans</h2></div><div id=\"empty-state\" class=\"card text-center\"><div class=\"card-body py-5\"><h3 class=\"h5\">No topology plans yet</h3><p class=\"text-muted mx-auto\" style=\"max-width: 36rem;\">AID turns a DIET/training topology plan into computed switch &amp; server quantities, a bill of materials, and per-fabric hhfab wiring. Start from a vendored template or paste your own YAML.</p><button id=\"new-plan-btn\" class=\"btn btn-success\">+ New plan</button></div></div>";
  }
  let rows = "";
  const _bind = plans.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const p = plans[_];
      const id = _M0FP25aidui3src7str__at(p, "id");
      const name = _M0FP25aidui3src7str__at(p, "name");
      const status = _M0FP25aidui3src7str__at(p, "status");
      const _bind$2 = _M0FP25aidui3src3get(p, "facts");
      let summary;
      if (_bind$2 === undefined) {
        summary = "";
      } else {
        const _Some = _bind$2;
        const _f = _Some;
        summary = _M0FP25aidui3src14facts__summary(_f);
      }
      rows = `${rows}<tr id=\"row-${_M0FP25aidui3src3esc(id)}\" style=\"cursor:pointer\" title=\"Open ${_M0FP25aidui3src3esc(name)}\"><td>${_M0FP25aidui3src3esc(name)}</td><td><code>${_M0FP25aidui3src3esc(id)}</code></td><td>${_M0FP25aidui3src13status__badge(status)}</td><td>${summary}</td><td class=\"text-end\"><button id=\"view-${_M0FP25aidui3src3esc(id)}\" class=\"btn btn-sm btn-outline-primary me-1\">View</button><button id=\"dup-${_M0FP25aidui3src3esc(id)}\" class=\"btn btn-sm btn-outline-secondary me-1\">Duplicate</button><button id=\"del-${_M0FP25aidui3src3esc(id)}\" class=\"btn btn-sm btn-outline-danger\">Delete</button></td></tr>`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const count = _M0MPC13int3Int18to__string_2einner(plans.length, 10);
  return `<div class=\"d-flex justify-content-between align-items-center mb-3\"><h2 class=\"h4 mb-0\">Topology Plans</h2><div><span class=\"badge text-bg-secondary me-2\">${count} plan(s)</span><button id=\"new-plan-btn\" class=\"btn btn-sm btn-success\">+ New plan</button></div></div><div id=\"list-error\" class=\"mb-2\" role=\"alert\" aria-live=\"assertive\"></div><table class=\"table table-hover align-middle\"><caption class=\"visually-hidden\">Topology plans — ${count} plan(s), with status, derived facts, and per-plan actions</caption><thead><tr><th scope=\"col\">Name</th><th scope=\"col\">ID</th><th scope=\"col\">Status</th><th scope=\"col\">Summary</th><th scope=\"col\" class=\"text-end\">Actions</th></tr></thead><tbody>${rows}</tbody></table>`;
}
function _M0FP25aidui3src21new__plan__form__html(templates_json) {
  let tpls;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(templates_json, 0, templates_json.length), 1024);
      let _tmp;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _tmp = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      tpls = _M0FP25aidui3src7arr__at(_tmp, "templates");
      break _L;
    }
    tpls = [];
  }
  let opts = "<option value=\"\">— Blank (paste your own YAML) —</option>";
  const _bind = tpls.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const t = tpls[_];
      const id = _M0FP25aidui3src7str__at(t, "id");
      const name = _M0FP25aidui3src7str__at(t, "name");
      const topo = _M0FP25aidui3src7str__at(t, "topology");
      opts = `${opts}<option value=\"${_M0FP25aidui3src3esc(id)}\">${_M0FP25aidui3src3esc(name)} (${_M0FP25aidui3src3esc(topo)})</option>`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return `<div class=\"d-flex justify-content-between align-items-center mb-3\"><h2 class=\"h4 mb-0\">New plan</h2><button id=\"new-cancel-btn\" class=\"btn btn-sm btn-outline-secondary\">Cancel</button></div><div id=\"new-error\" class=\"mb-2\" role=\"alert\" aria-live=\"assertive\"></div><div class=\"card\"><div class=\"card-body\"><div class=\"mb-3\"><label class=\"form-label\" for=\"new-name\">Name (optional — used as a label)</label><input id=\"new-name\" class=\"form-control\" type=\"text\" placeholder=\"My fabric plan\"></div><div class=\"mb-3\"><label class=\"form-label\" for=\"new-template\">Start from</label><select id=\"new-template\" class=\"form-select\">${opts}</select><div class=\"form-text\">Pick a starter to prefill the YAML, or leave Blank to paste your own.</div></div><div class=\"mb-3\"><label class=\"form-label\" for=\"new-yaml\">Plan YAML</label><textarea id=\"new-yaml\" class=\"form-control font-monospace\" rows=\"18\" spellcheck=\"false\" placeholder=\"meta:\n  case_id: my-plan\n  name: My Plan\n...\"></textarea></div><button id=\"new-submit-btn\" class=\"btn btn-primary\">Create plan</button></div></div>`;
}
function _M0FP25aidui3src23new__plan__choice__html(templates_json) {
  let count;
  let _try_err;
  _L: {
    _L$2: {
      let n = 0;
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(templates_json, 0, templates_json.length), 1024);
      let _tmp;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _tmp = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      const _bind$2 = _M0FP25aidui3src7arr__at(_tmp, "templates");
      const _bind$3 = _bind$2.length;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$3) {
          const t = _bind$2[_];
          if (_M0FP25aidui3src7str__at(t, "kind") === "reference") {
            n = n + 1 | 0;
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      count = n;
      break _L;
    }
    count = 0;
  }
  const count_hint = count > 0 ? ` <span class=\"badge text-bg-info\">${_M0MPC13int3Int18to__string_2einner(count, 10)} available</span>` : "";
  return `<div class=\"d-flex justify-content-between align-items-center mb-3\"><h2 class=\"h4 mb-0\">New plan</h2><button id=\"new-cancel-btn\" class=\"btn btn-sm btn-outline-secondary\">Cancel</button></div><p class=\"text-secondary\">Choose how to start. You can edit everything in the structured editor afterwards; raw YAML stays available as an expert path.</p><div class=\"row g-3\"><div class=\"col-md-4\"><div class=\"card h-100\"><div class=\"card-body d-flex flex-column\"><h3 class=\"h5 card-title\">Start from a reference topology${count_hint}</h3><p class=\"card-text text-secondary flex-grow-1\">Clone a built-in reference design (mesh or Clos) into your own editable plan, then customize it in the structured editor. Recommended for most new plans.</p><button id=\"choice-reference\" class=\"btn btn-primary mt-2 align-self-start\">Browse reference topologies</button></div></div></div><div class=\"col-md-4\"><div class=\"card h-100\"><div class=\"card-body d-flex flex-column\"><h3 class=\"h5 card-title\">Create a guided draft</h3><p class=\"card-text text-secondary flex-grow-1\">Start a new topology from a minimal valid draft, then compose it in the structured editor. Good for building your own design from scratch.</p><button id=\"choice-draft\" class=\"btn btn-outline-primary mt-2 align-self-start\">Create a guided draft</button></div></div></div><div class=\"col-md-4\"><div class=\"card h-100\"><div class=\"card-body d-flex flex-column\"><h3 class=\"h5 card-title\">Import / paste YAML</h3><p class=\"card-text text-secondary flex-grow-1\">Paste or import an existing DIET/training topology plan. For expert users authoring the YAML directly.</p><button id=\"choice-import\" class=\"btn btn-outline-secondary mt-2 align-self-start\">Paste YAML</button></div></div></div></div>`;
}
function _M0FP25aidui3src19draft__picker__html(templates_json) {
  let root;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(templates_json, 0, templates_json.length), 1024);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        root = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return _M0FP25aidui3src9warn__box("Could not parse draft starters.");
  }
  let cards = "";
  const _bind = _M0FP25aidui3src7arr__at(root, "templates");
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const t = _bind[_];
      _L$2: {
        const _p = _M0FP25aidui3src7str__at(t, "kind");
        const _p$2 = "draft";
        if (!(_p === _p$2)) {
          break _L$2;
        }
        const id = _M0FP25aidui3src7str__at(t, "id");
        const name = _M0FP25aidui3src7str__at(t, "name");
        const topo = _M0FP25aidui3src7str__at(t, "topology");
        const desc = _M0FP25aidui3src7str__at(t, "description");
        cards = `${cards}<div class=\"col-md-6 mb-3\"><div class=\"card h-100\"><div class=\"card-body d-flex flex-column\"><h3 class=\"h6 card-title\">${_M0FP25aidui3src3esc(name)}</h3><span class=\"badge text-bg-info align-self-start mb-2\">${_M0FP25aidui3src3esc(topo)}</span><p class=\"card-text small text-secondary flex-grow-1\">${_M0FP25aidui3src3esc(desc)}</p><button id=\"use-template-${_M0FP25aidui3src3esc(id)}\" class=\"btn btn-sm btn-primary mt-2\">Use as starting point</button></div></div></div>`;
        break _L$2;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return `<div class=\"d-flex justify-content-between align-items-center mb-3\"><h2 class=\"h4 mb-0\">Create a guided draft</h2><button id=\"new-cancel-btn\" class=\"btn btn-sm btn-outline-secondary\">Cancel</button></div><p class=\"text-secondary\">Start from a minimal valid draft, then compose it in the structured editor.</p><div id=\"reference-error\" class=\"mb-2\" role=\"alert\" aria-live=\"assertive\"></div><div class=\"mb-3\" style=\"max-width: 28rem;\"><label class=\"form-label\" for=\"draft-name\">Plan name</label><input id=\"draft-name\" class=\"form-control\" type=\"text\" placeholder=\"My new topology\"></div><div class=\"row\">${cards}</div>`;
}
function _M0FP25aidui3src13library__html(catalog_json) {
  let root;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(catalog_json, 0, catalog_json.length), 1024);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        root = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return _M0FP25aidui3src9warn__box("Could not parse the library.");
  }
  const items = _M0FP25aidui3src7arr__at(root, "items");
  let rows = "";
  const _bind = items.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const it = items[_];
      const _bind$2 = _M0FP25aidui3src3get(it, "id");
      let name;
      if (_bind$2 === undefined) {
        name = "";
      } else {
        const _Some = _bind$2;
        const _idobj = _Some;
        name = _M0FP25aidui3src7str__at(_idobj, "name");
      }
      const kind = _M0FP25aidui3src7str__at(it, "kind");
      const layer = _M0FP25aidui3src7str__at(it, "layer");
      const manufacturer = _M0FP25aidui3src7str__at(it, "manufacturer");
      const model = _M0FP25aidui3src7str__at(it, "model");
      const part = _M0FP25aidui3src7str__at(it, "part_number");
      rows = `${rows}<tr id=\"catalog-item-${_M0FP25aidui3src3esc(name)}\" style=\"cursor:pointer\" title=\"Show ${_M0FP25aidui3src3esc(name)}\"><td><code>${_M0FP25aidui3src3esc(name)}</code></td><td>${_M0FP25aidui3src3esc(kind)}</td><td>${_M0FP25aidui3src3esc(layer)}</td><td>${_M0FP25aidui3src3esc(manufacturer)}</td><td>${_M0FP25aidui3src3esc(model)}</td><td>${_M0FP25aidui3src3esc(part)}</td></tr>`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const count = _M0MPC13int3Int18to__string_2einner(items.length, 10);
  return `<div class=\"d-flex justify-content-between align-items-center mb-3\"><h2 class=\"h4 mb-0\">Library</h2><span class=\"badge text-bg-secondary\">${count} item(s)</span></div><p class=\"text-secondary\">Reusable inventory — the built-in component catalog shared across the reference topologies. Read-only.</p><div id=\"library-detail\" class=\"mb-3\"></div><table class=\"table table-hover align-middle\"><caption class=\"visually-hidden\">Built-in library — ${count} catalog item(s) with kind, layer, and identity</caption><thead><tr><th scope=\"col\">ID</th><th scope=\"col\">Kind</th><th scope=\"col\">Layer</th><th scope=\"col\">Manufacturer</th><th scope=\"col\">Model</th><th scope=\"col\">Part #</th></tr></thead><tbody>${rows}</tbody></table>`;
}
function _M0FP25aidui3src19library__item__html(item_json) {
  let it;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(item_json, 0, item_json.length), 1024);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        it = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return _M0FP25aidui3src9warn__box("Could not parse the library item.");
  }
  const _bind = _M0FP25aidui3src3get(it, "id");
  let name;
  if (_bind === undefined) {
    name = "";
  } else {
    const _Some = _bind;
    const _idobj = _Some;
    name = _M0FP25aidui3src7str__at(_idobj, "name");
  }
  const _bind$2 = _M0FP25aidui3src3get(it, "id");
  let version;
  if (_bind$2 === undefined) {
    version = "";
  } else {
    const _Some = _bind$2;
    const _idobj = _Some;
    version = _M0FP25aidui3src7str__at(_idobj, "version");
  }
  const kind = _M0FP25aidui3src7str__at(it, "kind");
  const layer = _M0FP25aidui3src7str__at(it, "layer");
  const manufacturer = _M0FP25aidui3src7str__at(it, "manufacturer");
  const model = _M0FP25aidui3src7str__at(it, "model");
  const part = _M0FP25aidui3src7str__at(it, "part_number");
  const desc = _M0FP25aidui3src7str__at(it, "description");
  return `<div class=\"card\"><div class=\"card-body\"><div class=\"d-flex justify-content-between align-items-center mb-2\"><h3 class=\"h5 mb-0\"><code>${_M0FP25aidui3src3esc(name)}</code> <span class=\"text-secondary\">@${_M0FP25aidui3src3esc(version)}</span></h3><button id=\"library-detail-close\" class=\"btn btn-sm btn-outline-secondary\">Close</button></div><dl class=\"row mb-0\"><dt class=\"col-sm-3\">Kind</dt><dd class=\"col-sm-9\">${_M0FP25aidui3src3esc(kind)}</dd><dt class=\"col-sm-3\">Layer</dt><dd class=\"col-sm-9\">${_M0FP25aidui3src3esc(layer)}</dd><dt class=\"col-sm-3\">Manufacturer</dt><dd class=\"col-sm-9\">${_M0FP25aidui3src3esc(manufacturer)}</dd><dt class=\"col-sm-3\">Model</dt><dd class=\"col-sm-9\">${_M0FP25aidui3src3esc(model)}</dd><dt class=\"col-sm-3\">Part #</dt><dd class=\"col-sm-9\">${_M0FP25aidui3src3esc(part)}</dd><dt class=\"col-sm-3\">Description</dt><dd class=\"col-sm-9\">${_M0FP25aidui3src3esc(desc)}</dd></dl></div></div>`;
}
function _M0FP25aidui3src24reference__gallery__html(templates_json) {
  let root;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(templates_json, 0, templates_json.length), 1024);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        root = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return _M0FP25aidui3src9warn__box("Could not parse reference topologies.");
  }
  const tpls = _M0FP25aidui3src7arr__at(root, "templates");
  let cards = "";
  const _bind = tpls.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const t = tpls[_];
      _L$2: {
        const _p = _M0FP25aidui3src7str__at(t, "kind");
        const _p$2 = "reference";
        if (!(_p === _p$2)) {
          break _L$2;
        }
        const id = _M0FP25aidui3src7str__at(t, "id");
        const name = _M0FP25aidui3src7str__at(t, "name");
        const topo = _M0FP25aidui3src7str__at(t, "topology");
        const desc = _M0FP25aidui3src7str__at(t, "description");
        cards = `${cards}<div class=\"col-md-6 col-lg-4 mb-3\"><div class=\"card h-100\"><div class=\"card-body d-flex flex-column\"><h3 class=\"h6 card-title\">${_M0FP25aidui3src3esc(name)}</h3><span class=\"badge text-bg-info align-self-start mb-2\">${_M0FP25aidui3src3esc(topo)}</span><p class=\"card-text small text-secondary flex-grow-1\">${_M0FP25aidui3src3esc(desc)}</p><button id=\"use-template-${_M0FP25aidui3src3esc(id)}\" class=\"btn btn-sm btn-primary mt-2\">Use as starting point</button></div></div></div>`;
        break _L$2;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return `<div class=\"d-flex justify-content-between align-items-center mb-3\"><h2 class=\"h4 mb-0\">Reference topologies</h2></div><p class=\"text-secondary\">Built-in reference designs. \"Use as starting point\" creates your own editable plan (a detached copy — no link back).</p><div id=\"reference-error\" class=\"mb-2\" role=\"alert\" aria-live=\"assertive\"></div><div class=\"row\">${cards}</div>`;
}
function _M0FP25aidui3src18plan__detail__html(detail_json) {
  let root;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(detail_json, 0, detail_json.length), 1024);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        root = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return _M0FP25aidui3src9warn__box("Could not parse plan detail.");
  }
  const id = _M0FP25aidui3src7str__at(root, "id");
  const name = _M0FP25aidui3src7str__at(root, "name");
  const status = _M0FP25aidui3src7str__at(root, "status");
  const yaml = _M0FP25aidui3src7str__at(root, "yaml");
  const _bind = _M0FP25aidui3src3get(root, "facts");
  let header_facts;
  if (_bind === undefined) {
    header_facts = "";
  } else {
    const _Some = _bind;
    const _f = _Some;
    header_facts = `<div id=\"detail-facts\" class=\"mb-3\">${_M0FP25aidui3src14facts__summary(_f)}</div>`;
  }
  return `<nav aria-label=\"breadcrumb\"><ol class=\"breadcrumb\"><li class=\"breadcrumb-item\"><button id=\"crumb-plans\" class=\"btn btn-link p-0 align-baseline\">Plans</button></li><li class=\"breadcrumb-item active\" aria-current=\"page\">${_M0FP25aidui3src3esc(name)}</li></ol></nav><div class=\"d-flex justify-content-between align-items-center mb-2\"><h2 class=\"h4 mb-0\">${_M0FP25aidui3src3esc(name)}</h2>${_M0FP25aidui3src13status__badge(status)}</div>${header_facts}<div id=\"live-validation\" class=\"mb-3\" role=\"status\" aria-live=\"polite\"></div><div class=\"row g-3\"><div class=\"col-md-4\"><div class=\"card\"><div class=\"card-header\">Plan</div><div class=\"card-body\"><dl class=\"row mb-3\"><dt class=\"col-5\">ID</dt><dd class=\"col-7\"><code>${_M0FP25aidui3src3esc(id)}</code></dd><dt class=\"col-5\">Status</dt><dd class=\"col-7\">${_M0FP25aidui3src13status__badge(status)}</dd></dl><div class=\"btn-toolbar mb-2\" role=\"toolbar\" aria-label=\"Plan actions\"><div class=\"btn-group btn-group-sm me-2 mb-1\" role=\"group\" aria-label=\"Compute\"><button id=\"calc-btn\" class=\"btn btn-primary\">Calculate</button><button id=\"bom-btn\" class=\"btn btn-outline-secondary\">View BOM</button></div><div class=\"btn-group btn-group-sm mb-1\" role=\"group\" aria-label=\"Manage\"><button id=\"detail-del-btn\" class=\"btn btn-outline-danger\">Delete</button></div></div><button id=\"back-btn\" class=\"btn btn-link btn-sm p-0\">&larr; All plans</button></div></div></div><div class=\"col-md-8\"><div class=\"card\"><div class=\"card-header d-flex justify-content-between align-items-center\"><span>Plan YAML (editable)</span><button id=\"save-btn\" class=\"btn btn-success btn-sm\">Save</button></div><div class=\"card-body\"><div id=\"edit-error\" class=\"mb-2\" role=\"alert\" aria-live=\"assertive\"></div><textarea id=\"stored-plan-yaml\" class=\"d-none\">${_M0FP25aidui3src3esc(yaml)}</textarea><textarea id=\"edit-yaml\" class=\"form-control font-monospace\" rows=\"22\" spellcheck=\"false\">${_M0FP25aidui3src3esc(yaml)}</textarea><div class=\"form-text\">Edit the raw plan YAML and Save, then Calculate to see the change reflected.</div></div></div></div></div><div id=\"structure-editor\" class=\"mt-3\"></div><div id=\"overlay-section\" class=\"mt-3\"></div><div id=\"detail-result\" class=\"mt-3\" role=\"status\" aria-live=\"polite\"></div>`;
}
function _M0FP25aidui3src22overlay__section__html(present, overlay_yaml) {
  const badge = present ? _M0FP25aidui3src11status__cue("text-bg-success", "✓", "present") : _M0FP25aidui3src11status__cue("text-bg-secondary", "○", "none");
  return `<div class=\"card\"><div class=\"card-header d-flex justify-content-between align-items-center\"><span>Optic / identity overlay ${badge}</span><button id=\"overlay-save-btn\" class=\"btn btn-success btn-sm\">Save overlay</button></div><div class=\"card-body\"><div id=\"overlay-error\" class=\"mb-2\" role=\"alert\" aria-live=\"assertive\"></div><div class=\"form-text mb-2\">The overlay supplies optic SKUs/identity — without it the BOM's optic columns are blank.</div><textarea id=\"overlay-yaml\" class=\"form-control font-monospace\" rows=\"14\" spellcheck=\"false\" placeholder=\"items:\n  - id: { name: my-optic, version: '1' }\n    ...\">${_M0FP25aidui3src3esc(overlay_yaml)}</textarea></div></div>`;
}
function _M0FP25aidui3src15quantity__table(root, key, title) {
  const items = _M0FP25aidui3src7arr__at(root, key);
  if (items.length === 0) {
    return "";
  }
  let rows = "";
  const _bind = items.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const q = items[_];
      rows = `${rows}<tr><td>${_M0FP25aidui3src3esc(_M0FP25aidui3src7str__at(q, "class_id"))}</td><td class=\"text-end\">${_M0MPC13int3Int18to__string_2einner(_M0FP25aidui3src7int__at(q, "quantity"), 10)}</td></tr>`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return `<h4 class=\"h6\">${title}</h4><table class=\"table table-sm mb-3\"><caption class=\"visually-hidden\">${_M0FP25aidui3src3esc(title)} per device class</caption><thead><tr><th scope=\"col\">Class</th><th scope=\"col\" class=\"text-end\">Qty</th></tr></thead><tbody>${rows}</tbody></table>`;
}
function _M0FP25aidui3src22wiring__download__html(fabrics) {
  const names = [];
  const _bind = fabrics.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const f = fabrics[_];
      if (f.$tag === 4) {
        const _String = f;
        const _s = _String._0;
        _M0MPC15array5Array4pushGsE(names, _s);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (names.length === 0) {
    return "";
  }
  let btns = "";
  const _bind$2 = names.length;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$2) {
      const name = names[_];
      btns = `${btns}<button id=\"wiring-${_M0FP25aidui3src3esc(name)}\" class=\"btn btn-outline-success btn-sm me-2 mb-2\" data-fabric=\"${_M0FP25aidui3src3esc(name)}\">Download wiring: ${_M0FP25aidui3src3esc(name)}</button>`;
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return `<hr><h4 class=\"h6\">Validated wiring (hhfab)</h4><div class=\"d-flex flex-wrap\">${btns}</div>`;
}
function _M0FP25aidui3src19calc__summary__html(calc_json) {
  let root;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(calc_json, 0, calc_json.length), 1024);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        root = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return _M0FP25aidui3src9warn__box("Could not parse calc result.");
  }
  const _bind = _M0FP25aidui3src3get(root, "error");
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _x = _Some;
    if (_x.$tag === 4) {
      const _String = _x;
      const _msg = _String._0;
      return `<div class=\"alert alert-danger\"><strong>Cannot resolve plan:</strong> ${_M0FP25aidui3src3esc(_msg)}</div>`;
    }
  }
  const is_valid = _M0FP25aidui3src8bool__at(root, "is_valid");
  const badge = is_valid ? _M0FP25aidui3src11status__cue("text-bg-success", "✓", "Valid") : _M0FP25aidui3src11status__cue("text-bg-danger", "✗", "Invalid");
  const endpoints = _M0MPC13int3Int18to__string_2einner(_M0FP25aidui3src7arr__at(root, "endpoints").length, 10);
  const verdicts = _M0MPC13int3Int18to__string_2einner(_M0FP25aidui3src7arr__at(root, "transceiver_verdicts").length, 10);
  const errors = _M0FP25aidui3src7arr__at(root, "errors");
  let err_rows = "";
  const _bind$2 = errors.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const e = errors[_];
      err_rows = `${err_rows}<li class=\"list-group-item list-group-item-danger\"><code>${_M0FP25aidui3src3esc(_M0FP25aidui3src7str__at(e, "code"))}</code> ${_M0FP25aidui3src3esc(_M0FP25aidui3src7str__at(e, "message"))}</li>`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const err_block = errors.length > 0 ? `<ul class=\"list-group list-group-flush\">${err_rows}</ul>` : "";
  const wiring_block = is_valid ? _M0FP25aidui3src22wiring__download__html(_M0FP25aidui3src7arr__at(root, "managed_fabrics")) : "";
  return `<div class=\"card\"><div class=\"card-header d-flex justify-content-between align-items-center\"><span>Validation</span>${badge}</div><div class=\"card-body\">${_M0FP25aidui3src15quantity__table(root, "switch_quantity", "Switch quantities")}${_M0FP25aidui3src15quantity__table(root, "server_quantity", "Server quantities")}<p class=\"mb-0 text-muted small\">${endpoints} endpoint(s) · ${verdicts} transceiver verdict(s)</p>${wiring_block}</div>${err_block}</div>`;
}
function _M0FP25aidui3src16managed__fabrics(calc_json) {
  let root;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(calc_json, 0, calc_json.length), 1024);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        root = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return [];
  }
  const names = [];
  const _bind = _M0FP25aidui3src7arr__at(root, "managed_fabrics");
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const f = _bind[_];
      if (f.$tag === 4) {
        const _String = f;
        const _s = _String._0;
        _M0MPC15array5Array4pushGsE(names, _s);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return names;
}
function _M0FP25aidui3src9bom__html(bom_json) {
  let root;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(bom_json, 0, bom_json.length), 1024);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        root = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return _M0FP25aidui3src9warn__box("Could not parse BOM.");
  }
  const items = _M0FP25aidui3src7arr__at(root, "rows");
  let rows = "";
  const _bind = items.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const r = items[_];
      rows = `${rows}<tr><td>${_M0FP25aidui3src3esc(_M0FP25aidui3src7str__at(r, "section"))}</td><td>${_M0FP25aidui3src3esc(_M0FP25aidui3src7str__at(r, "module_type_model"))}</td><td>${_M0FP25aidui3src3esc(_M0FP25aidui3src7str__at(r, "hedgehog_class"))}</td><td>${_M0FP25aidui3src3esc(_M0FP25aidui3src7str__at(r, "manufacturer"))}</td><td class=\"text-end\">${_M0FP25aidui3src3esc(_M0FP25aidui3src7str__at(r, "quantity"))}</td><td>${_M0FP25aidui3src3esc(_M0FP25aidui3src7str__at(r, "standard"))}</td></tr>`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const suppressed = _M0MPC13int3Int18to__string_2einner(_M0FP25aidui3src7int__at(root, "suppressed_cable_assembly_count"), 10);
  return `<div class=\"d-flex justify-content-between align-items-center\"><h3 class=\"h5 mb-0\">Bill of Materials</h3><button id=\"bom-csv-btn\" class=\"btn btn-outline-secondary btn-sm\">Download BOM (CSV)</button></div><table class=\"table table-sm mt-2\"><caption class=\"visually-hidden\">Line items: one row per device and optic, with section, model, class, manufacturer, and quantity</caption><thead><tr><th scope=\"col\">Section</th><th scope=\"col\">Model</th><th scope=\"col\">Class</th><th scope=\"col\">Manufacturer</th><th scope=\"col\" class=\"text-end\">Qty</th><th scope=\"col\">Optic standard</th></tr></thead><tbody>${rows}</tbody></table><p class=\"text-muted small mb-0\">Suppressed cable assemblies: ${suppressed}</p>`;
}
function _M0FP25aidui3src4jval(j) {
  if (j.$tag === 4) {
    const _String = j;
    return _String._0;
  } else {
    return "";
  }
}
function _M0FP25aidui3src12select__html(id, options, selected, blank, aria_label) {
  let opts = blank ? "<option value=\"\"></option>" : "";
  const _bind = options.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const o = options[_];
      const v = _M0FP25aidui3src4jval(o);
      const sel = v === selected ? " selected" : "";
      opts = `${opts}<option value=\"${_M0FP25aidui3src3esc(v)}\"${sel}>${_M0FP25aidui3src3esc(v)}</option>`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return `<select id=\"${_M0FP25aidui3src3esc(id)}\" class=\"form-select form-select-sm\" aria-label=\"${_M0FP25aidui3src3esc(aria_label)}\">${opts}</select>`;
}
function _M0FP25aidui3src15select__strings(id, options, selected, aria_label) {
  let opts = "";
  const _bind = options.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = options[_];
      const sel = v === selected ? " selected" : "";
      opts = `${opts}<option value=\"${_M0FP25aidui3src3esc(v)}\"${sel}>${_M0FP25aidui3src3esc(v)}</option>`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return `<select id=\"${_M0FP25aidui3src3esc(id)}\" class=\"form-select form-select-sm\" aria-label=\"${_M0FP25aidui3src3esc(aria_label)}\">${opts}</select>`;
}
function _M0FP25aidui3src12topo__selectN3optS387(current, v) {
  const sel = v === current ? " selected" : "";
  return `<option value=\"${v}\"${sel}>${v}</option>`;
}
function _M0FP25aidui3src12topo__select(id, current, aria_label) {
  const blank = current === "" ? "<option value=\"\" selected></option>" : "";
  return `<select id=\"${_M0FP25aidui3src3esc(id)}\" class=\"form-select form-select-sm\" aria-label=\"${_M0FP25aidui3src3esc(aria_label)}\">${blank}${_M0FP25aidui3src12topo__selectN3optS387(current, "mesh")}${_M0FP25aidui3src12topo__selectN3optS387(current, "clos")}</select>`;
}
function _M0FP25aidui3src15override__value(sw) {
  const _bind = _M0FP25aidui3src3get(sw, "override_quantity");
  if (_bind === undefined) {
    return "";
  } else {
    const _Some = _bind;
    const _x = _Some;
    if (_x.$tag === 3) {
      const _Number = _x;
      const _n = _Number._0;
      return _M0MPC13int3Int18to__string_2einner(_M0MPC16double6Double7to__int(_n), 10);
    } else {
      return "";
    }
  }
}
function _M0FP25aidui3src14add__nic__form(server_class_ids, module_types) {
  return `<div class=\"card mb-2\"><div class=\"card-body\"><div class=\"small text-muted mb-2\">Add NIC</div><div class=\"row g-2 align-items-end\"><div class=\"col-4\">${_M0FP25aidui3src15select__strings("add-nic-server", server_class_ids, "", "Parent server class for new NIC")}</div><div class=\"col-3\"><input id=\"add-nic-id\" class=\"form-control form-control-sm\" placeholder=\"nic_id\" aria-label=\"New NIC id\"></div><div class=\"col-3\">${_M0FP25aidui3src12select__html("add-nic-module", module_types, "", true, "New NIC module type")}</div><div class=\"col-2\"><button id=\"add-nic-btn\" class=\"btn btn-sm btn-outline-success\">Add</button></div></div></div></div>`;
}
function _M0FP25aidui3src24add__switch__class__form(device_type_extensions) {
  const fabric_classes = ["managed", "unmanaged"];
  const roles = ["server-leaf", "border-leaf", "spine", "virtual"];
  return `<div class=\"card mb-3\"><div class=\"card-body\"><div class=\"small text-muted mb-2\">Add switch class</div><div class=\"row g-2 align-items-end\"><div class=\"col-3\"><input id=\"add-swc-id\" class=\"form-control form-control-sm\" placeholder=\"new_switch_class_id\" aria-label=\"New switch class id\"></div><div class=\"col-3\"><input id=\"add-swc-fabric-name\" class=\"form-control form-control-sm\" placeholder=\"fabric_name\" aria-label=\"New switch class fabric name\"></div><div class=\"col-2\">${_M0FP25aidui3src15select__strings("add-swc-fabric-class", fabric_classes, "managed", "New switch class fabric class")}</div><div class=\"col-2\">${_M0FP25aidui3src15select__strings("add-swc-role", roles, "server-leaf", "New switch class hedgehog role")}</div></div><div class=\"row g-2 mt-1 align-items-end\"><div class=\"col-4\">${_M0FP25aidui3src12select__html("add-swc-devext", device_type_extensions, "", true, "New switch class device type extension")}</div><div class=\"col-3\">${_M0FP25aidui3src12topo__select("add-swc-topo", "", "New switch class topology mode")}</div><div class=\"col-3\"><input id=\"add-swc-override\" class=\"form-control form-control-sm\" type=\"number\" min=\"1\" placeholder=\"override qty (opt)\" aria-label=\"New switch class override quantity\"></div><div class=\"col-2\"><button id=\"add-swc-btn\" class=\"btn btn-sm btn-outline-success\">Add</button></div></div></div></div>`;
}
function _M0FP25aidui3src15add__zone__form(switch_class_ids, breakout_options, module_types) {
  const zone_types = ["server", "uplink", "mesh", "peer", "session", "oob"];
  const allocs = ["sequential", "interleaved", "custom"];
  return `<div class=\"card mb-2\"><div class=\"card-body\"><div class=\"small text-muted mb-2\">Add switch port zone</div><div class=\"row g-2 align-items-end\"><div class=\"col-3\">${_M0FP25aidui3src15select__strings("add-zone-swc", switch_class_ids, "", "Parent switch class for new zone")}</div><div class=\"col-3\"><input id=\"add-zone-name\" class=\"form-control form-control-sm\" placeholder=\"zone_name\" aria-label=\"New zone name\"></div><div class=\"col-2\">${_M0FP25aidui3src15select__strings("add-zone-type", zone_types, "server", "New zone type")}</div><div class=\"col-2\"><input id=\"add-zone-portspec\" class=\"form-control form-control-sm\" placeholder=\"port_spec\" aria-label=\"New zone port spec\"></div></div><div class=\"row g-2 mt-1 align-items-end\"><div class=\"col-3\">${_M0FP25aidui3src12select__html("add-zone-breakout", breakout_options, "", true, "New zone breakout option")}</div><div class=\"col-3\">${_M0FP25aidui3src12select__html("add-zone-xcvr", module_types, "", true, "New zone transceiver module type")}</div><div class=\"col-2\">${_M0FP25aidui3src15select__strings("add-zone-alloc", allocs, "sequential", "New zone allocation strategy")}</div><div class=\"col-2\"><input id=\"add-zone-priority\" class=\"form-control form-control-sm\" type=\"number\" placeholder=\"priority\" aria-label=\"New zone priority\"></div><div class=\"col-2\"><button id=\"add-zone-btn\" class=\"btn btn-sm btn-outline-success\">Add</button></div></div></div></div>`;
}
function _M0FP25aidui3src23structure__editor__html(structure_json) {
  let root;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(structure_json, 0, structure_json.length), 1024);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        root = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return _M0FP25aidui3src9warn__box("Could not parse plan structure.");
  }
  const _bind = _M0FP25aidui3src3get(root, "catalog");
  let module_types;
  if (_bind === undefined) {
    module_types = [];
  } else {
    const _Some = _bind;
    const _c = _Some;
    module_types = _M0FP25aidui3src7arr__at(_c, "module_types");
  }
  const _bind$2 = _M0FP25aidui3src3get(root, "catalog");
  let device_type_extensions;
  if (_bind$2 === undefined) {
    device_type_extensions = [];
  } else {
    const _Some = _bind$2;
    const _c = _Some;
    device_type_extensions = _M0FP25aidui3src7arr__at(_c, "device_type_extensions");
  }
  const _bind$3 = _M0FP25aidui3src3get(root, "catalog");
  let device_types;
  if (_bind$3 === undefined) {
    device_types = [];
  } else {
    const _Some = _bind$3;
    const _c = _Some;
    device_types = _M0FP25aidui3src7arr__at(_c, "device_types");
  }
  const _bind$4 = _M0FP25aidui3src3get(root, "catalog");
  let target_zones;
  if (_bind$4 === undefined) {
    target_zones = [];
  } else {
    const _Some = _bind$4;
    const _c = _Some;
    target_zones = _M0FP25aidui3src7arr__at(_c, "target_zones");
  }
  const _bind$5 = _M0FP25aidui3src3get(root, "catalog");
  let breakout_options;
  if (_bind$5 === undefined) {
    breakout_options = [];
  } else {
    const _Some = _bind$5;
    const _c = _Some;
    breakout_options = _M0FP25aidui3src7arr__at(_c, "breakout_options");
  }
  const switch_class_ids = [];
  const _bind$6 = _M0FP25aidui3src7arr__at(root, "switch_classes");
  const _bind$7 = _bind$6.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$7) {
      const s = _bind$6[_];
      _M0MPC15array5Array4pushGsE(switch_class_ids, _M0FP25aidui3src7str__at(s, "id"));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const server_class_ids = [];
  const _bind$8 = _M0FP25aidui3src7arr__at(root, "server_classes");
  const _bind$9 = _bind$8.length;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$9) {
      const sc = _bind$8[_];
      _M0MPC15array5Array4pushGsE(server_class_ids, _M0FP25aidui3src7str__at(sc, "id"));
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let srv = "";
  const _bind$10 = _M0FP25aidui3src7arr__at(root, "server_classes");
  const _bind$11 = _bind$10.length;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$11) {
      const sc = _bind$10[_];
      const id = _M0FP25aidui3src7str__at(sc, "id");
      const qty = _M0MPC13int3Int18to__string_2einner(_M0FP25aidui3src7int__at(sc, "quantity"), 10);
      const gpus = _M0MPC13int3Int18to__string_2einner(_M0FP25aidui3src7int__at(sc, "gpus_per_server"), 10);
      const devtype = _M0FP25aidui3src7str__at(sc, "server_device_type");
      let nic_rows = "";
      const nic_ids = [];
      const _bind$12 = _M0FP25aidui3src7arr__at(sc, "nics");
      const _bind$13 = _bind$12.length;
      let _tmp$4 = 0;
      while (true) {
        const _$2 = _tmp$4;
        if (_$2 < _bind$13) {
          const n = _bind$12[_$2];
          const nicid = _M0FP25aidui3src7str__at(n, "nic_id");
          _M0MPC15array5Array4pushGsE(nic_ids, nicid);
          const mt = _M0FP25aidui3src7str__at(n, "module_type");
          nic_rows = `${nic_rows}<div class=\"row g-2 align-items-center mb-1\"><div class=\"col-4\"><code>${_M0FP25aidui3src3esc(nicid)}</code></div><div class=\"col-8\">${_M0FP25aidui3src12select__html(`nic-${id}-${nicid}`, module_types, mt, false, `Module type for NIC ${nicid} on ${id}`)}</div></div>`;
          _tmp$4 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const dist_opts = ["same-switch", "alternating", "rail-optimized"];
      let conn_rows = "";
      const _bind$14 = _M0FP25aidui3src7arr__at(sc, "connections");
      const _bind$15 = _bind$14.length;
      let _tmp$5 = 0;
      while (true) {
        const _$2 = _tmp$5;
        if (_$2 < _bind$15) {
          const cn = _bind$14[_$2];
          const ci = _M0MPC13int3Int18to__string_2einner(_M0FP25aidui3src7int__at(cn, "index"), 10);
          const cid = _M0FP25aidui3src7str__at(cn, "connection_id");
          conn_rows = `${conn_rows}<tr><td class=\"text-nowrap\"><code>${_M0FP25aidui3src3esc(cid)}</code></td><td>${_M0FP25aidui3src12select__html(`conn-${ci}-target_zone`, target_zones, _M0FP25aidui3src7str__at(cn, "target_zone"), false, `Target zone for connection ${cid}`)}</td><td>${_M0FP25aidui3src15select__strings(`conn-${ci}-nic`, nic_ids, _M0FP25aidui3src7str__at(cn, "nic"), `NIC for connection ${cid}`)}</td><td>${_M0FP25aidui3src15select__strings(`conn-${ci}-distribution`, dist_opts, _M0FP25aidui3src7str__at(cn, "distribution"), `Distribution for connection ${cid}`)}</td><td><input id=\"conn-${ci}-speed\" class=\"form-control form-control-sm\" type=\"number\" aria-label=\"Speed for connection ${_M0FP25aidui3src3esc(cid)}\" value=\"${_M0MPC13int3Int18to__string_2einner(_M0FP25aidui3src7int__at(cn, "speed"), 10)}\"></td><td><input id=\"conn-${ci}-ports\" class=\"form-control form-control-sm\" type=\"number\" min=\"1\" aria-label=\"Ports for connection ${_M0FP25aidui3src3esc(cid)}\" value=\"${_M0MPC13int3Int18to__string_2einner(_M0FP25aidui3src7int__at(cn, "ports_per_connection"), 10)}\"></td><td><button id=\"conn-rm-${ci}\" class=\"btn btn-outline-danger btn-sm\" aria-label=\"Remove connection ${_M0FP25aidui3src3esc(cid)}\"><span aria-hidden=\"true\">✕</span></button></td></tr>`;
          _tmp$5 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const conn_table = _M0FP25aidui3src7arr__at(sc, "connections").length > 0 ? `<table class=\"table table-sm align-middle mb-2\"><caption class=\"visually-hidden\">Server connections</caption><thead><tr><th scope=\"col\">ID</th><th scope=\"col\">Target zone</th><th scope=\"col\">NIC</th><th scope=\"col\">Distribution</th><th scope=\"col\">Speed</th><th scope=\"col\">Ports</th><th scope=\"col\"><span class=\"visually-hidden\">Actions</span></th></tr></thead><tbody>${conn_rows}</tbody></table>` : "<div class=\"small text-muted mb-2\">No connections.</div>";
      const add_conn = `<div class=\"row g-2 mb-1 align-items-center\"><div class=\"col-3\"><input id=\"addconn-${_M0FP25aidui3src3esc(id)}-id\" class=\"form-control form-control-sm\" placeholder=\"connection_id\" aria-label=\"New connection id for ${_M0FP25aidui3src3esc(id)}\"></div><div class=\"col-4\">${_M0FP25aidui3src12select__html(`addconn-${id}-target_zone`, target_zones, "", true, `Target zone for new connection on ${id}`)}</div><div class=\"col-2\">${_M0FP25aidui3src15select__strings(`addconn-${id}-nic`, nic_ids, "", `NIC for new connection on ${id}`)}</div><div class=\"col-2\"><input id=\"addconn-${_M0FP25aidui3src3esc(id)}-speed\" class=\"form-control form-control-sm\" type=\"number\" placeholder=\"speed\" aria-label=\"Speed for new connection on ${_M0FP25aidui3src3esc(id)}\"></div><div class=\"col-1\"><button id=\"addconn-${_M0FP25aidui3src3esc(id)}\" class=\"btn btn-outline-success btn-sm\" aria-label=\"Add connection to ${_M0FP25aidui3src3esc(id)}\"><span aria-hidden=\"true\">+</span></button></div></div>`;
      srv = `${srv}<div class=\"card mb-2\"><div class=\"card-body\"><div class=\"fw-semibold mb-2\">${_M0FP25aidui3src3esc(id)}</div><div class=\"row g-2 mb-2\"><div class=\"col-6\"><label class=\"form-label mb-0 small\" for=\"srv-${_M0FP25aidui3src3esc(id)}-qty\">Quantity</label><input id=\"srv-${_M0FP25aidui3src3esc(id)}-qty\" class=\"form-control form-control-sm\" type=\"number\" min=\"0\" value=\"${qty}\"></div><div class=\"col-6\"><label class=\"form-label mb-0 small\" for=\"srv-${_M0FP25aidui3src3esc(id)}-gpus\">GPUs/server</label><input id=\"srv-${_M0FP25aidui3src3esc(id)}-gpus\" class=\"form-control form-control-sm\" type=\"number\" min=\"0\" value=\"${gpus}\"></div></div><div class=\"mb-2\"><label class=\"form-label mb-0 small\" for=\"srv-${_M0FP25aidui3src3esc(id)}-devtype\">Device type</label>${_M0FP25aidui3src12select__html(`srv-${id}-devtype`, device_types, devtype, false, `Device type for ${id}`)}</div><div class=\"small text-muted\">NICs (module type)</div>${nic_rows}<hr class=\"my-2\"><div class=\"small text-muted\">Connections</div>${conn_table}${add_conn}</div></div>`;
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let sw = "";
  const _bind$12 = _M0FP25aidui3src7arr__at(root, "switch_classes");
  const _bind$13 = _bind$12.length;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$13) {
      const s = _bind$12[_];
      const id = _M0FP25aidui3src7str__at(s, "id");
      const topo = _M0FP25aidui3src7str__at(s, "topology_mode");
      const devext = _M0FP25aidui3src7str__at(s, "device_type_extension");
      const ov = _M0FP25aidui3src15override__value(s);
      sw = `${sw}<div class=\"card mb-2\"><div class=\"card-body\"><div class=\"fw-semibold mb-2\">${_M0FP25aidui3src3esc(id)}</div><div class=\"row g-2\"><div class=\"col-4\"><label class=\"form-label mb-0 small\" for=\"sw-${_M0FP25aidui3src3esc(id)}-topo\">Topology</label>${_M0FP25aidui3src12topo__select(`sw-${id}-topo`, topo, `Topology mode for ${id}`)}</div><div class=\"col-5\"><label class=\"form-label mb-0 small\" for=\"sw-${_M0FP25aidui3src3esc(id)}-devext\">Device type</label>${_M0FP25aidui3src12select__html(`sw-${id}-devext`, device_type_extensions, devext, false, `Device type for ${id}`)}</div><div class=\"col-3\"><label class=\"form-label mb-0 small\" for=\"sw-${_M0FP25aidui3src3esc(id)}-override\">Override qty</label><input id=\"sw-${_M0FP25aidui3src3esc(id)}-override\" class=\"form-control form-control-sm\" type=\"number\" min=\"1\" placeholder=\"(derived)\" value=\"${_M0FP25aidui3src3esc(ov)}\"></div></div></div></div>`;
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return `<div class=\"card\"><div class=\"card-header d-flex justify-content-between align-items-center\"><span>Structured editor</span></div><div class=\"card-body\"><input type=\"hidden\" id=\"structure-data\" value=\"${_M0FP25aidui3src3esc(structure_json)}\"><div id=\"structure-error\" class=\"mb-2\" role=\"alert\" aria-live=\"assertive\"></div><h3 class=\"h6\">Server classes</h3>${srv}<div class=\"card mb-3\"><div class=\"card-body\"><div class=\"small text-muted mb-2\" id=\"add-srv-label\">Add server class</div><div class=\"row g-2\"><div class=\"col-3\"><input id=\"add-srv-id\" class=\"form-control form-control-sm\" placeholder=\"new_class_id\" aria-label=\"New server class id\"></div><div class=\"col-2\"><input id=\"add-srv-qty\" class=\"form-control form-control-sm\" type=\"number\" min=\"1\" value=\"1\" aria-label=\"New server class quantity\"></div><div class=\"col-2\"><input id=\"add-srv-gpus\" class=\"form-control form-control-sm\" type=\"number\" min=\"0\" value=\"0\" aria-label=\"New server class GPUs per server\"></div><div class=\"col-3\">${_M0FP25aidui3src12select__html("add-srv-devtype", device_types, "", true, "New server class device type")}</div><div class=\"col-2\"><button id=\"add-srv-btn\" class=\"btn btn-sm btn-outline-success\">Add</button></div></div></div></div><button id=\"save-srv-btn\" class=\"btn btn-primary btn-sm me-2 mb-3\">Save server classes</button><button id=\"save-conn-btn\" class=\"btn btn-primary btn-sm mb-3\">Save connections</button><h3 class=\"h6\">Switch classes</h3>${sw}${_M0FP25aidui3src24add__switch__class__form(device_type_extensions)}<button id=\"save-sw-btn\" class=\"btn btn-primary btn-sm\">Save switch classes</button><hr class=\"my-3\"><h3 class=\"h6\">Switch port zones</h3>${_M0FP25aidui3src15add__zone__form(switch_class_ids, breakout_options, module_types)}<hr class=\"my-3\"><h3 class=\"h6\">NICs</h3>${_M0FP25aidui3src14add__nic__form(server_class_ids, module_types)}</div></div>`;
}
function _M0FP25aidui3src18render__plan__list(target, plans_json) {
  _M0FP25aidui3src9set__html(target, _M0FP25aidui3src16plan__list__html(plans_json));
}
function _M0FP25aidui3src20render__plan__detail(target, detail_json) {
  _M0FP25aidui3src9set__html(target, _M0FP25aidui3src18plan__detail__html(detail_json));
}
function _M0FP25aidui3src11render__bom(target, bom_json) {
  _M0FP25aidui3src9set__html(target, _M0FP25aidui3src9bom__html(bom_json));
}
function _M0FP25aidui3src8api__get(path, cb) {
  _M0FP25aidui3src10fetch__get(`${_M0FP25aidui3src9api__base}${path}`, cb);
}
function _M0FP25aidui3src9api__post(path, body, cb) {
  _M0FP25aidui3src11fetch__post(`${_M0FP25aidui3src9api__base}${path}`, body, cb);
}
function _M0FP25aidui3src8api__put(path, body, cb) {
  _M0FP25aidui3src10fetch__put(`${_M0FP25aidui3src9api__base}${path}`, body, cb);
}
function _M0FP25aidui3src11api__delete(path, cb) {
  _M0FP25aidui3src13fetch__delete(`${_M0FP25aidui3src9api__base}${path}`, cb);
}
function _M0FP25aidui3src13set__inflight(id, busy, label) {
  _M0FP25aidui3src13set__disabled(id, busy);
  _M0FP25aidui3src9set__text(id, label);
}
function _M0FP25aidui3src18download__bom__csv(plan_id) {
  _M0FP25aidui3src13set__inflight("bom-csv-btn", true, "Downloading…");
  _M0FP25aidui3src8api__get(`/plans/${plan_id}/bom?format=csv`, (ok, status, body) => {
    _M0FP25aidui3src13set__inflight("bom-csv-btn", false, "Download BOM (CSV)");
    if (!ok || _M0FP25aidui3src16body__has__error(body)) {
      _M0FP25aidui3src9set__html("detail-result", _M0FP25aidui3src11error__html(status, body));
      return undefined;
    }
    _M0FP25aidui3src10save__file(`${plan_id}-bom.csv`, body);
  });
}
function _M0FP25aidui3src9load__bom(target, plan_id) {
  _M0FP25aidui3src13set__inflight("bom-btn", true, "Loading…");
  _M0FP25aidui3src8api__get(`/plans/${plan_id}/bom`, (ok, status, body) => {
    _M0FP25aidui3src13set__inflight("bom-btn", false, "View BOM");
    if (!ok || _M0FP25aidui3src16body__has__error(body)) {
      _M0FP25aidui3src9set__html(target, _M0FP25aidui3src11error__html(status, body));
      return undefined;
    }
    _M0FP25aidui3src9set__html(target, _M0FP25aidui3src9bom__html(body));
    _M0FP25aidui3src9on__click("bom-csv-btn", () => {
      _M0FP25aidui3src18download__bom__csv(plan_id);
    });
  });
}
function _M0FP25aidui3src13load__overlay(id) {
  _M0FP25aidui3src8api__get(`/plans/${id}/overlay`, (ok, status, body) => {
    if (ok && !_M0FP25aidui3src16body__has__error(body)) {
      _M0FP25aidui3src9set__html("overlay-section", _M0FP25aidui3src22overlay__section__html(true, body));
      _M0FP25aidui3src9on__click("overlay-save-btn", () => {
        _M0FP25aidui3src13save__overlay(id);
      });
      return;
    } else {
      if (status === 404) {
        _M0FP25aidui3src9set__html("overlay-section", _M0FP25aidui3src22overlay__section__html(false, ""));
        _M0FP25aidui3src9on__click("overlay-save-btn", () => {
          _M0FP25aidui3src13save__overlay(id);
        });
        return;
      } else {
        _M0FP25aidui3src9set__html("overlay-section", _M0FP25aidui3src11error__html(status, body));
        return;
      }
    }
  });
}
function _M0FP25aidui3src13save__overlay(id) {
  _M0FP25aidui3src13set__inflight("overlay-save-btn", true, "Saving…");
  _M0FP25aidui3src8api__put(`/plans/${id}/overlay`, _M0FP25aidui3src10get__value("overlay-yaml"), (ok, status, b) => {
    _M0FP25aidui3src13set__inflight("overlay-save-btn", false, "Save overlay");
    if (!ok || _M0FP25aidui3src16body__has__error(b)) {
      _M0FP25aidui3src9set__html("overlay-error", _M0FP25aidui3src11error__html(status, b));
      return undefined;
    }
    _M0FP25aidui3src13load__overlay(id);
  });
}
function _M0FP25aidui3src13op__add__conn(class_id, conn_id, tz, nic, speed) {
  return `{\"op\":\"add_connection\",\"server_class\":\"${_M0FP25aidui3src12json__escape(class_id)}\",\"connection_id\":\"${_M0FP25aidui3src12json__escape(conn_id)}\",\"fields\":{\"target_zone\":\"${_M0FP25aidui3src12json__escape(tz)}\",\"nic\":\"${_M0FP25aidui3src12json__escape(nic)}\",\"speed\":\"${_M0FP25aidui3src12json__escape(speed)}\",\"ports_per_connection\":\"1\",\"distribution\":\"same-switch\"}}`;
}
function _M0FP25aidui3src9join__ops(ops) {
  let body = "{\"ops\":[";
  let first = true;
  const _bind = ops.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const o = ops[_];
      if (!first) {
        body = `${body},`;
      }
      body = `${body}${o}`;
      first = false;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return `${body}]}`;
}
function _M0FP25aidui3src6jfield(body, key, value) {
  return value === "" ? body : `${body},\"${key}\":\"${_M0FP25aidui3src12json__escape(value)}\"`;
}
function _M0FP25aidui3src13op__set__conn(idx, field, value) {
  return `{\"op\":\"set_connection_field\",\"conn_index\":${idx},\"field\":\"${field}\",\"value\":\"${_M0FP25aidui3src12json__escape(value)}\"}`;
}
function _M0FP25aidui3src24collect__connection__ops(root) {
  const ops = [];
  const _bind = _M0FP25aidui3src7arr__at(root, "server_classes");
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const sc = _bind[_];
      const _bind$3 = _M0FP25aidui3src7arr__at(sc, "connections");
      const _bind$4 = _bind$3.length;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$4) {
          const cn = _bind$3[_$2];
          const ci = _M0MPC13int3Int18to__string_2einner(_M0FP25aidui3src7int__at(cn, "index"), 10);
          _M0MPC15array5Array4pushGsE(ops, _M0FP25aidui3src13op__set__conn(ci, "target_zone", _M0FP25aidui3src10get__value(`conn-${ci}-target_zone`)));
          _M0MPC15array5Array4pushGsE(ops, _M0FP25aidui3src13op__set__conn(ci, "nic", _M0FP25aidui3src10get__value(`conn-${ci}-nic`)));
          _M0MPC15array5Array4pushGsE(ops, _M0FP25aidui3src13op__set__conn(ci, "distribution", _M0FP25aidui3src10get__value(`conn-${ci}-distribution`)));
          _M0MPC15array5Array4pushGsE(ops, _M0FP25aidui3src13op__set__conn(ci, "speed", _M0FP25aidui3src10get__value(`conn-${ci}-speed`)));
          _M0MPC15array5Array4pushGsE(ops, _M0FP25aidui3src13op__set__conn(ci, "ports_per_connection", _M0FP25aidui3src10get__value(`conn-${ci}-ports`)));
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return ops;
}
function _M0FP25aidui3src22parse__structure__data() {
  let _try_err;
  _L: {
    const _bind = _M0FP25aidui3src10get__value("structure-data");
    const _bind$2 = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(_bind, 0, _bind.length), 1024);
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      return _ok._0;
    } else {
      const _err = _bind$2;
      _try_err = _err._0;
      break _L;
    }
  }
  return undefined;
}
function _M0FP25aidui3src12op__set__nic(scid, nicid, value) {
  return `{\"op\":\"set_nic_module_type\",\"server_class\":\"${_M0FP25aidui3src12json__escape(scid)}\",\"nic_id\":\"${_M0FP25aidui3src12json__escape(nicid)}\",\"value\":\"${_M0FP25aidui3src12json__escape(value)}\"}`;
}
function _M0FP25aidui3src15op__set__server(scid, field, value) {
  return `{\"op\":\"set_server_field\",\"server_class\":\"${_M0FP25aidui3src12json__escape(scid)}\",\"field\":\"${field}\",\"value\":\"${_M0FP25aidui3src12json__escape(value)}\"}`;
}
function _M0FP25aidui3src20collect__server__ops(root) {
  const ops = [];
  const _bind = _M0FP25aidui3src7arr__at(root, "server_classes");
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const sc = _bind[_];
      const scid = _M0FP25aidui3src7str__at(sc, "id");
      _M0MPC15array5Array4pushGsE(ops, _M0FP25aidui3src15op__set__server(scid, "quantity", _M0FP25aidui3src10get__value(`srv-${scid}-qty`)));
      _M0MPC15array5Array4pushGsE(ops, _M0FP25aidui3src15op__set__server(scid, "gpus_per_server", _M0FP25aidui3src10get__value(`srv-${scid}-gpus`)));
      _M0MPC15array5Array4pushGsE(ops, _M0FP25aidui3src15op__set__server(scid, "server_device_type", _M0FP25aidui3src10get__value(`srv-${scid}-devtype`)));
      const _bind$3 = _M0FP25aidui3src7arr__at(sc, "nics");
      const _bind$4 = _bind$3.length;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$4) {
          const n = _bind$3[_$2];
          const nicid = _M0FP25aidui3src7str__at(n, "nic_id");
          _M0MPC15array5Array4pushGsE(ops, _M0FP25aidui3src12op__set__nic(scid, nicid, _M0FP25aidui3src10get__value(`nic-${scid}-${nicid}`)));
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return ops;
}
function _M0FP25aidui3src15op__set__switch(swid, field, value) {
  return `{\"op\":\"set_switch_field\",\"switch_class\":\"${_M0FP25aidui3src12json__escape(swid)}\",\"field\":\"${field}\",\"value\":\"${_M0FP25aidui3src12json__escape(value)}\"}`;
}
function _M0FP25aidui3src20collect__switch__ops(root) {
  const ops = [];
  const _bind = _M0FP25aidui3src7arr__at(root, "switch_classes");
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const s = _bind[_];
      const swid = _M0FP25aidui3src7str__at(s, "id");
      _M0MPC15array5Array4pushGsE(ops, _M0FP25aidui3src15op__set__switch(swid, "topology_mode", _M0FP25aidui3src10get__value(`sw-${swid}-topo`)));
      _M0MPC15array5Array4pushGsE(ops, _M0FP25aidui3src15op__set__switch(swid, "device_type_extension", _M0FP25aidui3src10get__value(`sw-${swid}-devext`)));
      _M0MPC15array5Array4pushGsE(ops, _M0FP25aidui3src15op__set__switch(swid, "override_quantity", _M0FP25aidui3src10get__value(`sw-${swid}-override`)));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return ops;
}
function _M0FP25aidui3src14join__op__list(ops) {
  let out = "";
  let first = true;
  const _bind = ops.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const o = ops[_];
      if (!first) {
        out = `${out},`;
      }
      out = `${out}${o}`;
      first = false;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP25aidui3src13run__validate(body) {
  _M0FP25aidui3src9live__seq.n = _M0FP25aidui3src9live__seq.n + 1 | 0;
  const mine = _M0FP25aidui3src9live__seq.n;
  _M0FP25aidui3src9set__html("live-validation", "<div class=\"text-muted small d-flex align-items-center\" aria-busy=\"true\"><div class=\"spinner-border spinner-border-sm me-2\" aria-hidden=\"true\"></div>validating…</div>");
  _M0FP25aidui3src9api__post("/validate", body, (ok, status, b) => {
    if (mine !== _M0FP25aidui3src9live__seq.n) {
      return undefined;
    }
    if (!ok || _M0FP25aidui3src16body__has__error(b)) {
      _M0FP25aidui3src9set__html("live-validation", _M0FP25aidui3src11error__html(status, b));
      return;
    } else {
      _M0FP25aidui3src9set__html("live-validation", _M0FP25aidui3src19calc__summary__html(b));
      return;
    }
  });
}
function _M0FP25aidui3src20validate__structured() {
  const _bind = _M0FP25aidui3src22parse__structure__data();
  if (_bind === undefined) {
    return;
  } else {
    const _Some = _bind;
    const _root = _Some;
    const ops = _M0FP25aidui3src20collect__server__ops(_root);
    const _bind$2 = _M0FP25aidui3src20collect__switch__ops(_root);
    const _bind$3 = _bind$2.length;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$3) {
        const o = _bind$2[_];
        _M0MPC15array5Array4pushGsE(ops, o);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$4 = _M0FP25aidui3src24collect__connection__ops(_root);
    const _bind$5 = _bind$4.length;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$5) {
        const o = _bind$4[_];
        _M0MPC15array5Array4pushGsE(ops, o);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP25aidui3src13run__validate(`{\"yaml\":\"${_M0FP25aidui3src12json__escape(_M0FP25aidui3src10get__value("stored-plan-yaml"))}\",\"ops\":[${_M0FP25aidui3src14join__op__list(ops)}]}`);
    return;
  }
}
function _M0FP25aidui3src13str__at__body(body, key) {
  let root;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(body, 0, body.length), 1024);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        root = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return "";
  }
  return _M0FP25aidui3src7str__at(root, key);
}
function _M0FP25aidui3src16download__wiring(plan_id, fabric) {
  const btn = `wiring-${fabric}`;
  _M0FP25aidui3src13set__inflight(btn, true, "Downloading…");
  _M0FP25aidui3src8api__get(`/plans/${plan_id}/wiring/${fabric}`, (ok, status, body) => {
    _M0FP25aidui3src13set__inflight(btn, false, `Download wiring: ${fabric}`);
    if (!ok || _M0FP25aidui3src16body__has__error(body)) {
      _M0FP25aidui3src9set__html("detail-result", _M0FP25aidui3src11error__html(status, body));
      return undefined;
    }
    _M0FP25aidui3src10save__file(`${plan_id}-${fabric}.yaml`, body);
  });
}
function _M0FP25aidui3src21wire__wiring__buttons(plan_id, calc_body) {
  const _bind = _M0FP25aidui3src16managed__fabrics(calc_body);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const fabric = _bind[_];
      _M0FP25aidui3src9on__click(`wiring-${fabric}`, () => {
        _M0FP25aidui3src16download__wiring(plan_id, fabric);
      });
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP25aidui3src13trigger__calc(target, plan_id) {
  _M0FP25aidui3src13set__inflight("calc-btn", true, "Calculating…");
  _M0FP25aidui3src9api__post(`/plans/${plan_id}/calc`, "{}", (ok, status, body) => {
    _M0FP25aidui3src13set__inflight("calc-btn", false, "Calculate");
    if (!ok) {
      _M0FP25aidui3src9set__html(target, _M0FP25aidui3src11error__html(status, body));
      return undefined;
    }
    _M0FP25aidui3src9set__html(target, _M0FP25aidui3src19calc__summary__html(body));
    _M0FP25aidui3src21wire__wiring__buttons(plan_id, body);
  });
}
function _M0FP25aidui3src13validate__raw() {
  _M0FP25aidui3src13run__validate(`{\"yaml\":\"${_M0FP25aidui3src12json__escape(_M0FP25aidui3src10get__value("edit-yaml"))}\"}`);
}
function _M0FP25aidui3src23prefill__from__template(template_id) {
  if (template_id === "") {
    _M0FP25aidui3src10set__value("new-yaml", "");
    return undefined;
  }
  _M0FP25aidui3src8api__get(`/templates/${template_id}`, (ok, status, body) => {
    if (!ok || _M0FP25aidui3src16body__has__error(body)) {
      _M0FP25aidui3src9set__html("new-error", _M0FP25aidui3src11error__html(status, body));
      return undefined;
    }
    let root;
    let _try_err;
    _L: {
      _L$2: {
        const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(body, 0, body.length), 1024);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          root = _ok._0;
        } else {
          const _err = _bind;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      return undefined;
    }
    _M0FP25aidui3src10set__value("new-yaml", _M0FP25aidui3src7str__at(root, "training"));
  });
}
function _M0FP25aidui3src11load__plans(target) {
  _M0FP25aidui3src9set__html(target, _M0FP25aidui3src13loading__html("Loading plans…"));
  _M0FP25aidui3src8api__get("/plans", (ok, status, body) => {
    if (!ok || _M0FP25aidui3src16body__has__error(body)) {
      _M0FP25aidui3src9set__html(target, _M0FP25aidui3src11error__html(status, body));
      return undefined;
    }
    _M0FP25aidui3src9set__html(target, _M0FP25aidui3src16plan__list__html(body));
    _M0FP25aidui3src16wire__plan__rows(body);
    _M0FP25aidui3src9on__click("new-plan-btn", () => {
      _M0FP25aidui3src21open__new__plan__form();
    });
  });
}
function _M0FP25aidui3src21open__new__plan__form() {
  _M0FP25aidui3src8api__get("/templates", (ok, status, body) => {
    const templates_json = ok && !_M0FP25aidui3src16body__has__error(body) ? body : "{}";
    _M0FP25aidui3src9set__html("app", _M0FP25aidui3src23new__plan__choice__html(templates_json));
    _M0FP25aidui3src9on__click("new-cancel-btn", () => {
      _M0FP25aidui3src11load__plans("app");
    });
    _M0FP25aidui3src9on__click("choice-reference", () => {
      _M0FP25aidui3src24load__reference__gallery();
    });
    _M0FP25aidui3src9on__click("choice-draft", () => {
      _M0FP25aidui3src19open__draft__picker(templates_json);
    });
    _M0FP25aidui3src9on__click("choice-import", () => {
      _M0FP25aidui3src18open__import__form(templates_json);
    });
  });
}
function _M0FP25aidui3src24load__reference__gallery() {
  _M0FP25aidui3src9set__html("app", _M0FP25aidui3src13loading__html("Loading reference topologies…"));
  _M0FP25aidui3src8api__get("/templates", (ok, status, body) => {
    if (!ok || _M0FP25aidui3src16body__has__error(body)) {
      _M0FP25aidui3src9set__html("app", _M0FP25aidui3src11error__html(status, body));
      return undefined;
    }
    _M0FP25aidui3src9set__html("app", _M0FP25aidui3src24reference__gallery__html(body));
    _M0FP25aidui3src22wire__reference__cards(body);
  });
}
function _M0FP25aidui3src22wire__reference__cards(templates_json) {
  let root;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(templates_json, 0, templates_json.length), 1024);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        root = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return undefined;
  }
  const _bind = _M0FP25aidui3src7arr__at(root, "templates");
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const t = _bind[_];
      const id = _M0FP25aidui3src7str__at(t, "id");
      _M0FP25aidui3src9on__click(`use-template-${id}`, () => {
        _M0FP25aidui3src13use__template(id);
      });
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP25aidui3src13use__template(template_id) {
  _M0FP25aidui3src8api__get(`/templates/${template_id}`, (ok, status, body) => {
    if (!ok || _M0FP25aidui3src16body__has__error(body)) {
      _M0FP25aidui3src9set__html("reference-error", _M0FP25aidui3src11error__html(status, body));
      return undefined;
    }
    let root;
    let _try_err;
    _L: {
      _L$2: {
        const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(body, 0, body.length), 1024);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          root = _ok._0;
        } else {
          const _err = _bind;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      return undefined;
    }
    const training = _M0FP25aidui3src7str__at(root, "training");
    _M0FP25aidui3src8api__get("/plans", (pok, ps, pbody) => {
      if (!pok || _M0FP25aidui3src16body__has__error(pbody)) {
        _M0FP25aidui3src9set__html("reference-error", _M0FP25aidui3src11error__html(ps, pbody));
        return undefined;
      }
      const base = _M0FP25aidui3src14read__case__id(training);
      const cloned = base === "" ? training : _M0FP25aidui3src21clone__yaml__identity(training, _M0FP25aidui3src13clone__suffix(pbody, base));
      _M0FP25aidui3src9api__post("/plans", cloned, (ok2, status2, body2) => {
        if (!ok2 || _M0FP25aidui3src16body__has__error(body2)) {
          _M0FP25aidui3src9set__html("reference-error", _M0FP25aidui3src11error__html(status2, body2));
          return undefined;
        }
        let r2;
        let _try_err$2;
        _L$2: {
          _L$3: {
            const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(body2, 0, body2.length), 1024);
            if (_bind.$tag === 1) {
              const _ok = _bind;
              r2 = _ok._0;
            } else {
              const _err = _bind;
              _try_err$2 = _err._0;
              break _L$3;
            }
            break _L$2;
          }
          return undefined;
        }
        const new_id = _M0FP25aidui3src7str__at(r2, "id");
        if (new_id === "") {
          _M0FP25aidui3src9set__html("reference-error", _M0FP25aidui3src11error__html(0, body2));
          return undefined;
        }
        _M0FP25aidui3src25attach__template__overlay(template_id, new_id);
      });
    });
  });
}
function _M0FP25aidui3src25attach__template__overlay(template_id, plan_id) {
  _M0FP25aidui3src8api__get(`/templates/${template_id}`, (ok, _status, body) => {
    if (!ok) {
      _M0FP25aidui3src12load__detail(plan_id);
      return undefined;
    }
    let root;
    let _try_err;
    _L: {
      _L$2: {
        const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(body, 0, body.length), 1024);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          root = _ok._0;
        } else {
          const _err = _bind;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      _M0FP25aidui3src12load__detail(plan_id);
      return undefined;
    }
    const overlay = _M0FP25aidui3src7str__at(root, "overlay");
    if (overlay === "") {
      _M0FP25aidui3src12load__detail(plan_id);
      return undefined;
    }
    _M0FP25aidui3src8api__put(`/plans/${plan_id}/overlay`, overlay, (_ok2, _s2, _b2) => {
      _M0FP25aidui3src12load__detail(plan_id);
    });
  });
}
function _M0FP25aidui3src12load__detail(id) {
  _M0FP25aidui3src9set__html("app", _M0FP25aidui3src13loading__html("Loading plan…"));
  _M0FP25aidui3src8api__get(`/plans/${id}`, (ok, status, body) => {
    if (!ok || _M0FP25aidui3src16body__has__error(body)) {
      _M0FP25aidui3src9set__html("app", _M0FP25aidui3src11error__html(status, body));
      return undefined;
    }
    _M0FP25aidui3src9set__html("app", _M0FP25aidui3src18plan__detail__html(body));
    _M0FP25aidui3src9on__click("calc-btn", () => {
      _M0FP25aidui3src13trigger__calc("detail-result", id);
    });
    _M0FP25aidui3src9on__click("bom-btn", () => {
      _M0FP25aidui3src9load__bom("detail-result", id);
    });
    _M0FP25aidui3src9on__click("save-btn", () => {
      _M0FP25aidui3src10save__plan(id);
    });
    _M0FP25aidui3src9on__click("back-btn", () => {
      _M0FP25aidui3src11load__plans("app");
    });
    _M0FP25aidui3src9on__click("crumb-plans", () => {
      _M0FP25aidui3src11load__plans("app");
    });
    _M0FP25aidui3src18on__change__within("edit-yaml", () => {
      _M0FP25aidui3src8schedule("live-validate", 500, () => {
        _M0FP25aidui3src13validate__raw();
      });
    });
    _M0FP25aidui3src15load__structure(id);
    _M0FP25aidui3src13load__overlay(id);
    _M0FP25aidui3src9on__click("detail-del-btn", () => {
      _M0FP25aidui3src26delete__plan__from__detail(id, _M0FP25aidui3src13str__at__body(body, "name"));
    });
  });
}
function _M0FP25aidui3src26delete__plan__from__detail(id, name) {
  const label = name === "" ? id : name;
  if (!_M0FP25aidui3src7confirm(`Delete plan \"${label}\"? This cannot be undone.`)) {
    return undefined;
  }
  _M0FP25aidui3src11api__delete(`/plans/${id}`, (ok, status, body) => {
    if (!ok || _M0FP25aidui3src16body__has__error(body)) {
      _M0FP25aidui3src9set__html("detail-result", _M0FP25aidui3src11error__html(status, body));
      return undefined;
    }
    _M0FP25aidui3src11load__plans("app");
  });
}
function _M0FP25aidui3src15load__structure(id) {
  _M0FP25aidui3src8api__get(`/plans/${id}/structure`, (ok, status, body) => {
    if (!ok || _M0FP25aidui3src16body__has__error(body)) {
      _M0FP25aidui3src9set__html("structure-editor", _M0FP25aidui3src11error__html(status, body));
      return undefined;
    }
    _M0FP25aidui3src9set__html("structure-editor", _M0FP25aidui3src23structure__editor__html(body));
    _M0FP25aidui3src9on__click("save-srv-btn", () => {
      _M0FP25aidui3src21save__server__classes(id);
    });
    _M0FP25aidui3src9on__click("save-sw-btn", () => {
      _M0FP25aidui3src21save__switch__classes(id);
    });
    _M0FP25aidui3src9on__click("save-conn-btn", () => {
      _M0FP25aidui3src17save__connections(id);
    });
    _M0FP25aidui3src9on__click("add-srv-btn", () => {
      _M0FP25aidui3src18add__server__class(id);
    });
    _M0FP25aidui3src9on__click("add-swc-btn", () => {
      _M0FP25aidui3src26add__switch__class__submit(id);
    });
    _M0FP25aidui3src9on__click("add-zone-btn", () => {
      _M0FP25aidui3src17add__zone__submit(id);
    });
    _M0FP25aidui3src9on__click("add-nic-btn", () => {
      _M0FP25aidui3src16add__nic__submit(id);
    });
    let _bind;
    let _try_err;
    _L: {
      _L$2: {
        const _bind$2 = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(body, 0, body.length), 1024);
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _bind = _ok._0;
        } else {
          const _err = _bind$2;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      _bind = undefined;
    }
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _root = _Some;
      const _bind$2 = _M0FP25aidui3src7arr__at(_root, "server_classes");
      const _bind$3 = _bind$2.length;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$3) {
          const sc = _bind$2[_];
          const class_id = _M0FP25aidui3src7str__at(sc, "id");
          _M0FP25aidui3src9on__click(`addconn-${class_id}`, () => {
            _M0FP25aidui3src23add__connection__submit(id, class_id);
          });
          const _bind$4 = _M0FP25aidui3src7arr__at(sc, "connections");
          const _bind$5 = _bind$4.length;
          let _tmp$2 = 0;
          while (true) {
            const _$2 = _tmp$2;
            if (_$2 < _bind$5) {
              const cn = _bind$4[_$2];
              const ci = _M0MPC13int3Int18to__string_2einner(_M0FP25aidui3src7int__at(cn, "index"), 10);
              _M0FP25aidui3src9on__click(`conn-rm-${ci}`, () => {
                _M0FP25aidui3src26remove__connection__submit(id, ci);
              });
              _tmp$2 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    _M0FP25aidui3src18on__change__within("structure-editor", () => {
      _M0FP25aidui3src8schedule("live-validate", 500, () => {
        _M0FP25aidui3src20validate__structured();
      });
    });
  });
}
function _M0FP25aidui3src23add__connection__submit(id, class_id) {
  const conn_id = _M0FP25aidui3src10get__value(`addconn-${class_id}-id`);
  if (conn_id === "") {
    _M0FP25aidui3src9set__html("structure-error", _M0FP25aidui3src9warn__box("Enter a connection id."));
    return undefined;
  }
  const op = _M0FP25aidui3src13op__add__conn(class_id, conn_id, _M0FP25aidui3src10get__value(`addconn-${class_id}-target_zone`), _M0FP25aidui3src10get__value(`addconn-${class_id}-nic`), _M0FP25aidui3src10get__value(`addconn-${class_id}-speed`));
  _M0FP25aidui3src16patch__structure(id, [op], `addconn-${class_id}`);
}
function _M0FP25aidui3src16patch__structure(id, ops, btn) {
  if (ops.length === 0) {
    return undefined;
  }
  _M0FP25aidui3src13set__inflight(btn, true, "Saving…");
  _M0FP25aidui3src8api__put(`/plans/${id}/structure`, _M0FP25aidui3src9join__ops(ops), (ok, status, body) => {
    _M0FP25aidui3src13set__inflight(btn, false, "Save");
    if (!ok || _M0FP25aidui3src16body__has__error(body)) {
      _M0FP25aidui3src9set__html("structure-error", _M0FP25aidui3src11error__html(status, body));
      return undefined;
    }
    _M0FP25aidui3src12load__detail(id);
  });
}
function _M0FP25aidui3src16add__nic__submit(id) {
  const nicid = _M0FP25aidui3src10get__value("add-nic-id");
  if (nicid === "") {
    _M0FP25aidui3src9set__html("structure-error", _M0FP25aidui3src9warn__box("Enter an id for the new NIC."));
    return undefined;
  }
  const op = `{\"op\":\"add_nic\",\"server_class\":\"${_M0FP25aidui3src12json__escape(_M0FP25aidui3src10get__value("add-nic-server"))}\",\"nic_id\":\"${_M0FP25aidui3src12json__escape(nicid)}\",\"value\":\"${_M0FP25aidui3src12json__escape(_M0FP25aidui3src10get__value("add-nic-module"))}\"}`;
  _M0FP25aidui3src16patch__structure(id, [op], "add-nic-btn");
}
function _M0FP25aidui3src18add__server__class(id) {
  const newid = _M0FP25aidui3src10get__value("add-srv-id");
  if (newid === "") {
    _M0FP25aidui3src9set__html("structure-error", _M0FP25aidui3src9warn__box("Enter an id for the new server class."));
    return undefined;
  }
  const op = `{\"op\":\"add_server_class\",\"server_class\":\"${_M0FP25aidui3src12json__escape(newid)}\",\"quantity\":\"${_M0FP25aidui3src12json__escape(_M0FP25aidui3src10get__value("add-srv-qty"))}\",\"gpus_per_server\":\"${_M0FP25aidui3src12json__escape(_M0FP25aidui3src10get__value("add-srv-gpus"))}\",\"server_device_type\":\"${_M0FP25aidui3src12json__escape(_M0FP25aidui3src10get__value("add-srv-devtype"))}\"}`;
  _M0FP25aidui3src16patch__structure(id, [op], "add-srv-btn");
}
function _M0FP25aidui3src26add__switch__class__submit(id) {
  const newid = _M0FP25aidui3src10get__value("add-swc-id");
  if (newid === "") {
    _M0FP25aidui3src9set__html("structure-error", _M0FP25aidui3src9warn__box("Enter an id for the new switch class."));
    return undefined;
  }
  let fields = `\"fabric_name\":\"${_M0FP25aidui3src12json__escape(_M0FP25aidui3src10get__value("add-swc-fabric-name"))}\",\"fabric_class\":\"${_M0FP25aidui3src12json__escape(_M0FP25aidui3src10get__value("add-swc-fabric-class"))}\",\"hedgehog_role\":\"${_M0FP25aidui3src12json__escape(_M0FP25aidui3src10get__value("add-swc-role"))}\",\"device_type_extension\":\"${_M0FP25aidui3src12json__escape(_M0FP25aidui3src10get__value("add-swc-devext"))}\"`;
  fields = _M0FP25aidui3src6jfield(fields, "topology_mode", _M0FP25aidui3src10get__value("add-swc-topo"));
  fields = _M0FP25aidui3src6jfield(fields, "override_quantity", _M0FP25aidui3src10get__value("add-swc-override"));
  const op = `{\"op\":\"add_switch_class\",\"switch_class\":\"${_M0FP25aidui3src12json__escape(newid)}\",\"fields\":{${fields}}}`;
  _M0FP25aidui3src16patch__structure(id, [op], "add-swc-btn");
}
function _M0FP25aidui3src17add__zone__submit(id) {
  const zname = _M0FP25aidui3src10get__value("add-zone-name");
  if (zname === "") {
    _M0FP25aidui3src9set__html("structure-error", _M0FP25aidui3src9warn__box("Enter a name for the new zone."));
    return undefined;
  }
  let fields = `\"zone_type\":\"${_M0FP25aidui3src12json__escape(_M0FP25aidui3src10get__value("add-zone-type"))}\",\"port_spec\":\"${_M0FP25aidui3src12json__escape(_M0FP25aidui3src10get__value("add-zone-portspec"))}\"`;
  fields = _M0FP25aidui3src6jfield(fields, "breakout_option", _M0FP25aidui3src10get__value("add-zone-breakout"));
  fields = _M0FP25aidui3src6jfield(fields, "transceiver_module_type", _M0FP25aidui3src10get__value("add-zone-xcvr"));
  fields = _M0FP25aidui3src6jfield(fields, "allocation_strategy", _M0FP25aidui3src10get__value("add-zone-alloc"));
  fields = _M0FP25aidui3src6jfield(fields, "priority", _M0FP25aidui3src10get__value("add-zone-priority"));
  const op = `{\"op\":\"add_zone\",\"switch_class\":\"${_M0FP25aidui3src12json__escape(_M0FP25aidui3src10get__value("add-zone-swc"))}\",\"zone_name\":\"${_M0FP25aidui3src12json__escape(zname)}\",\"fields\":{${fields}}}`;
  _M0FP25aidui3src16patch__structure(id, [op], "add-zone-btn");
}
function _M0FP25aidui3src26remove__connection__submit(id, idx) {
  _M0FP25aidui3src16patch__structure(id, [`{\"op\":\"remove_connection\",\"conn_index\":${idx}}`], `conn-rm-${idx}`);
}
function _M0FP25aidui3src17save__connections(id) {
  const _bind = _M0FP25aidui3src22parse__structure__data();
  if (_bind === undefined) {
    return;
  } else {
    const _Some = _bind;
    const _root = _Some;
    _M0FP25aidui3src16patch__structure(id, _M0FP25aidui3src24collect__connection__ops(_root), "save-conn-btn");
    return;
  }
}
function _M0FP25aidui3src21save__server__classes(id) {
  const _bind = _M0FP25aidui3src22parse__structure__data();
  if (_bind === undefined) {
    return;
  } else {
    const _Some = _bind;
    const _root = _Some;
    _M0FP25aidui3src16patch__structure(id, _M0FP25aidui3src20collect__server__ops(_root), "save-srv-btn");
    return;
  }
}
function _M0FP25aidui3src21save__switch__classes(id) {
  const _bind = _M0FP25aidui3src22parse__structure__data();
  if (_bind === undefined) {
    return;
  } else {
    const _Some = _bind;
    const _root = _Some;
    _M0FP25aidui3src16patch__structure(id, _M0FP25aidui3src20collect__switch__ops(_root), "save-sw-btn");
    return;
  }
}
function _M0FP25aidui3src10save__plan(id) {
  const yaml = _M0FP25aidui3src10get__value("edit-yaml");
  _M0FP25aidui3src13set__inflight("save-btn", true, "Saving…");
  _M0FP25aidui3src8api__put(`/plans/${id}`, yaml, (ok, status, body) => {
    _M0FP25aidui3src13set__inflight("save-btn", false, "Save");
    if (!ok || _M0FP25aidui3src16body__has__error(body)) {
      _M0FP25aidui3src9set__html("edit-error", _M0FP25aidui3src11error__html(status, body));
      return undefined;
    }
    _M0FP25aidui3src12load__detail(id);
  });
}
function _M0FP25aidui3src19open__draft__picker(templates_json) {
  _M0FP25aidui3src9set__html("app", _M0FP25aidui3src19draft__picker__html(templates_json));
  _M0FP25aidui3src9on__click("new-cancel-btn", () => {
    _M0FP25aidui3src11load__plans("app");
  });
  _M0FP25aidui3src18wire__draft__cards(templates_json);
}
function _M0FP25aidui3src18wire__draft__cards(templates_json) {
  let root;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(templates_json, 0, templates_json.length), 1024);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        root = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return undefined;
  }
  const _bind = _M0FP25aidui3src7arr__at(root, "templates");
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const t = _bind[_];
      _L$2: {
        const _p = _M0FP25aidui3src7str__at(t, "kind");
        const _p$2 = "draft";
        if (!(_p === _p$2)) {
          break _L$2;
        }
        const id = _M0FP25aidui3src7str__at(t, "id");
        _M0FP25aidui3src9on__click(`use-template-${id}`, () => {
          _M0FP25aidui3src21create__guided__draft(id);
        });
        break _L$2;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP25aidui3src21create__guided__draft(template_id) {
  const draft_name = _M0FP25aidui3src10get__value("draft-name");
  _M0FP25aidui3src8api__get(`/templates/${template_id}`, (ok, status, body) => {
    if (!ok || _M0FP25aidui3src16body__has__error(body)) {
      _M0FP25aidui3src9set__html("reference-error", _M0FP25aidui3src11error__html(status, body));
      return undefined;
    }
    let root;
    let _try_err;
    _L: {
      _L$2: {
        const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(body, 0, body.length), 1024);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          root = _ok._0;
        } else {
          const _err = _bind;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      return undefined;
    }
    const training = _M0FP25aidui3src7str__at(root, "training");
    _M0FP25aidui3src8api__get("/plans", (pok, ps, pbody) => {
      if (!pok || _M0FP25aidui3src16body__has__error(pbody)) {
        _M0FP25aidui3src9set__html("reference-error", _M0FP25aidui3src11error__html(ps, pbody));
        return undefined;
      }
      const base = _M0FP25aidui3src14read__case__id(training);
      const id_safe = base === "" ? training : _M0FP25aidui3src21clone__yaml__identity(training, _M0FP25aidui3src13clone__suffix(pbody, base));
      const cloned = _M0FP25aidui3src15set__meta__name(id_safe, draft_name);
      _M0FP25aidui3src9api__post("/plans", cloned, (ok2, status2, body2) => {
        if (!ok2 || _M0FP25aidui3src16body__has__error(body2)) {
          _M0FP25aidui3src9set__html("reference-error", _M0FP25aidui3src11error__html(status2, body2));
          return undefined;
        }
        let r2;
        let _try_err$2;
        _L$2: {
          _L$3: {
            const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(body2, 0, body2.length), 1024);
            if (_bind.$tag === 1) {
              const _ok = _bind;
              r2 = _ok._0;
            } else {
              const _err = _bind;
              _try_err$2 = _err._0;
              break _L$3;
            }
            break _L$2;
          }
          return undefined;
        }
        const new_id = _M0FP25aidui3src7str__at(r2, "id");
        if (new_id === "") {
          _M0FP25aidui3src9set__html("reference-error", _M0FP25aidui3src11error__html(0, body2));
          return undefined;
        }
        _M0FP25aidui3src25attach__template__overlay(template_id, new_id);
      });
    });
  });
}
function _M0FP25aidui3src18open__import__form(templates_json) {
  _M0FP25aidui3src9set__html("app", _M0FP25aidui3src21new__plan__form__html(templates_json));
  _M0FP25aidui3src9on__click("new-cancel-btn", () => {
    _M0FP25aidui3src11load__plans("app");
  });
  _M0FP25aidui3src9on__click("new-submit-btn", () => {
    _M0FP25aidui3src17submit__new__plan();
  });
  _M0FP25aidui3src10on__change("new-template", () => {
    _M0FP25aidui3src23prefill__from__template(_M0FP25aidui3src10get__value("new-template"));
  });
}
function _M0FP25aidui3src17submit__new__plan() {
  const yaml = _M0FP25aidui3src10get__value("new-yaml");
  const template_id = _M0FP25aidui3src10get__value("new-template");
  _M0FP25aidui3src13set__inflight("new-submit-btn", true, "Creating…");
  _M0FP25aidui3src9api__post("/plans", yaml, (ok, status, body) => {
    _M0FP25aidui3src13set__inflight("new-submit-btn", false, "Create plan");
    if (!ok || _M0FP25aidui3src16body__has__error(body)) {
      _M0FP25aidui3src9set__html("new-error", _M0FP25aidui3src11error__html(status, body));
      return undefined;
    }
    let root;
    let _try_err;
    _L: {
      _L$2: {
        const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(body, 0, body.length), 1024);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          root = _ok._0;
        } else {
          const _err = _bind;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      return undefined;
    }
    const new_id = _M0FP25aidui3src7str__at(root, "id");
    if (new_id === "") {
      _M0FP25aidui3src9set__html("new-error", _M0FP25aidui3src11error__html(0, body));
      return undefined;
    }
    if (template_id === "") {
      _M0FP25aidui3src12load__detail(new_id);
      return;
    } else {
      _M0FP25aidui3src25attach__template__overlay(template_id, new_id);
      return;
    }
  });
}
function _M0FP25aidui3src16wire__plan__rows(plans_json) {
  let root;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(plans_json, 0, plans_json.length), 1024);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        root = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return undefined;
  }
  const _bind = _M0FP25aidui3src7arr__at(root, "plans");
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const p = _bind[_];
      const id = _M0FP25aidui3src7str__at(p, "id");
      const name = _M0FP25aidui3src7str__at(p, "name");
      _M0FP25aidui3src9on__click(`view-${id}`, () => {
        _M0FP25aidui3src12load__detail(id);
      });
      _M0FP25aidui3src14on__click__row(`row-${id}`, () => {
        _M0FP25aidui3src12load__detail(id);
      });
      _M0FP25aidui3src9on__click(`dup-${id}`, () => {
        _M0FP25aidui3src15duplicate__plan(id, name);
      });
      _M0FP25aidui3src9on__click(`del-${id}`, () => {
        _M0FP25aidui3src12delete__plan(id, name);
      });
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP25aidui3src12delete__plan(id, name) {
  const label = name === "" ? id : name;
  if (!_M0FP25aidui3src7confirm(`Delete plan \"${label}\"? This cannot be undone.`)) {
    return undefined;
  }
  _M0FP25aidui3src11api__delete(`/plans/${id}`, (ok, status, body) => {
    if (!ok || _M0FP25aidui3src16body__has__error(body)) {
      _M0FP25aidui3src9set__html("list-error", _M0FP25aidui3src11error__html(status, body));
      return undefined;
    }
    _M0FP25aidui3src11load__plans("app");
  });
}
function _M0FP25aidui3src15duplicate__plan(id, _name) {
  _M0FP25aidui3src8api__get(`/plans/${id}`, (ok, status, body) => {
    if (!ok || _M0FP25aidui3src16body__has__error(body)) {
      _M0FP25aidui3src9set__html("list-error", _M0FP25aidui3src11error__html(status, body));
      return undefined;
    }
    let root;
    let _try_err;
    _L: {
      _L$2: {
        const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(body, 0, body.length), 1024);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          root = _ok._0;
        } else {
          const _err = _bind;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      return undefined;
    }
    const yaml = _M0FP25aidui3src7str__at(root, "yaml");
    _M0FP25aidui3src8api__get("/plans", (pok, ps, pbody) => {
      if (!pok || _M0FP25aidui3src16body__has__error(pbody)) {
        _M0FP25aidui3src9set__html("list-error", _M0FP25aidui3src11error__html(ps, pbody));
        return undefined;
      }
      const cloned = _M0FP25aidui3src21clone__yaml__identity(yaml, _M0FP25aidui3src13clone__suffix(pbody, id));
      _M0FP25aidui3src9api__post("/plans", cloned, (ok2, status2, body2) => {
        if (!ok2 || _M0FP25aidui3src16body__has__error(body2)) {
          _M0FP25aidui3src9set__html("list-error", _M0FP25aidui3src11error__html(status2, body2));
          return undefined;
        }
        let r2;
        let _try_err$2;
        _L$2: {
          _L$3: {
            const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(body2, 0, body2.length), 1024);
            if (_bind.$tag === 1) {
              const _ok = _bind;
              r2 = _ok._0;
            } else {
              const _err = _bind;
              _try_err$2 = _err._0;
              break _L$3;
            }
            break _L$2;
          }
          _M0FP25aidui3src11load__plans("app");
          return undefined;
        }
        const new_id = _M0FP25aidui3src7str__at(r2, "id");
        _M0FP25aidui3src28copy__overlay__then__refresh(id, new_id);
      });
    });
  });
}
function _M0FP25aidui3src28copy__overlay__then__refresh(src_id, new_id) {
  if (new_id === "") {
    _M0FP25aidui3src11load__plans("app");
    return undefined;
  }
  _M0FP25aidui3src8api__get(`/plans/${src_id}/overlay`, (ok, _s, body) => {
    if (!ok || (body === "" || _M0FP25aidui3src16body__has__error(body))) {
      _M0FP25aidui3src11load__plans("app");
      return undefined;
    }
    _M0FP25aidui3src8api__put(`/plans/${new_id}/overlay`, body, (_o, _os, _ob) => {
      _M0FP25aidui3src11load__plans("app");
    });
  });
}
function _M0FP25aidui3src19load__catalog__item(name) {
  _M0FP25aidui3src8api__get(`/catalog/${name}`, (ok, status, body) => {
    if (!ok || _M0FP25aidui3src16body__has__error(body)) {
      _M0FP25aidui3src9set__html("library-detail", _M0FP25aidui3src11error__html(status, body));
      return undefined;
    }
    _M0FP25aidui3src9set__html("library-detail", _M0FP25aidui3src19library__item__html(body));
    _M0FP25aidui3src9on__click("library-detail-close", () => {
      _M0FP25aidui3src9set__html("library-detail", "");
    });
  });
}
function _M0FP25aidui3src19wire__library__rows(catalog_json) {
  let root;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(catalog_json, 0, catalog_json.length), 1024);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        root = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return undefined;
  }
  const _bind = _M0FP25aidui3src7arr__at(root, "items");
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const it = _bind[_];
      const _bind$3 = _M0FP25aidui3src3get(it, "id");
      let name;
      if (_bind$3 === undefined) {
        name = "";
      } else {
        const _Some = _bind$3;
        const _idobj = _Some;
        name = _M0FP25aidui3src7str__at(_idobj, "name");
      }
      _M0FP25aidui3src14on__click__row(`catalog-item-${name}`, () => {
        _M0FP25aidui3src19load__catalog__item(name);
      });
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP25aidui3src13load__library() {
  _M0FP25aidui3src9set__html("app", _M0FP25aidui3src13loading__html("Loading library…"));
  _M0FP25aidui3src8api__get("/catalog", (ok, status, body) => {
    if (!ok || _M0FP25aidui3src16body__has__error(body)) {
      _M0FP25aidui3src9set__html("app", _M0FP25aidui3src11error__html(status, body));
      return undefined;
    }
    _M0FP25aidui3src9set__html("app", _M0FP25aidui3src13library__html(body));
    _M0FP25aidui3src19wire__library__rows(body);
  });
}
function _M0FP25aidui3src11main__entry() {
  _M0FP25aidui3src12console__log("AID UI starting");
  _M0FP25aidui3src9on__click("nav-home", () => {
    _M0FP25aidui3src11load__plans("app");
  });
  _M0FP25aidui3src9on__click("nav-reference", () => {
    _M0FP25aidui3src24load__reference__gallery();
  });
  _M0FP25aidui3src9on__click("nav-library", () => {
    _M0FP25aidui3src13load__library();
  });
  _M0FP25aidui3src11load__plans("app");
}
export { _M0FP25aidui3src21clone__yaml__identity as clone_yaml_identity, _M0FP25aidui3src15set__meta__name as set_meta_name, _M0FP25aidui3src14next__free__id as next_free_id, _M0FP25aidui3src16validating__html as validating_html, _M0FP25aidui3src13loading__html as loading_html, _M0FP25aidui3src21new__plan__form__html as new_plan_form_html, _M0FP25aidui3src23new__plan__choice__html as new_plan_choice_html, _M0FP25aidui3src19draft__picker__html as draft_picker_html, _M0FP25aidui3src13library__html as library_html, _M0FP25aidui3src24reference__gallery__html as reference_gallery_html, _M0FP25aidui3src22overlay__section__html as overlay_section_html, _M0FP25aidui3src23structure__editor__html as structure_editor_html, _M0FP25aidui3src18render__plan__list as render_plan_list, _M0FP25aidui3src20render__plan__detail as render_plan_detail, _M0FP25aidui3src11render__bom as render_bom, _M0FP25aidui3src18download__bom__csv as download_bom_csv, _M0FP25aidui3src13load__overlay as load_overlay, _M0FP25aidui3src13save__overlay as save_overlay, _M0FP25aidui3src20validate__structured as validate_structured, _M0FP25aidui3src16download__wiring as download_wiring, _M0FP25aidui3src13trigger__calc as trigger_calc, _M0FP25aidui3src13validate__raw as validate_raw, _M0FP25aidui3src11load__plans as load_plans, _M0FP25aidui3src24load__reference__gallery as load_reference_gallery, _M0FP25aidui3src16add__nic__submit as add_nic_submit, _M0FP25aidui3src26add__switch__class__submit as add_switch_class_submit, _M0FP25aidui3src17add__zone__submit as add_zone_submit, _M0FP25aidui3src13load__library as load_library, _M0FP25aidui3src11main__entry as main_entry }
