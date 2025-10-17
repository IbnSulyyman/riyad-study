"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "pages/_document";
exports.ids = ["pages/_document"];
exports.modules = {

/***/ "./src/pages/_document.tsx":
/*!*********************************!*\
  !*** ./src/pages/_document.tsx ***!
  \*********************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {\n__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-dev-runtime */ \"react/jsx-dev-runtime\");\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ \"react\");\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var next_document__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/document */ \"./node_modules/next/document.js\");\n/* harmony import */ var next_document__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_document__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var twind__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! twind */ \"twind\");\n/* harmony import */ var twind_server__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! twind/server */ \"twind/server\");\n/* harmony import */ var _twind_config__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../twind.config */ \"./src/twind.config.js\");\nvar __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([twind__WEBPACK_IMPORTED_MODULE_3__, twind_server__WEBPACK_IMPORTED_MODULE_4__]);\n([twind__WEBPACK_IMPORTED_MODULE_3__, twind_server__WEBPACK_IMPORTED_MODULE_4__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);\n\n\n\n\n\n\nconst sheet = (0,twind_server__WEBPACK_IMPORTED_MODULE_4__.asyncVirtualSheet)();\n(0,twind__WEBPACK_IMPORTED_MODULE_3__.setup)({\n    ..._twind_config__WEBPACK_IMPORTED_MODULE_5__[\"default\"],\n    sheet\n});\nclass MyDocument extends (next_document__WEBPACK_IMPORTED_MODULE_2___default()) {\n    static async getInitialProps(ctx) {\n        sheet.reset();\n        const initialProps = await next_document__WEBPACK_IMPORTED_MODULE_2___default().getInitialProps(ctx);\n        const { id, textContent } = (0,twind_server__WEBPACK_IMPORTED_MODULE_4__.getStyleTagProperties)(sheet);\n        const styleProps = {\n            id,\n            key: id,\n            dangerouslySetInnerHTML: {\n                __html: textContent\n            }\n        };\n        return {\n            ...initialProps,\n            styles: [\n                // eslint-disable-next-line @typescript-eslint/ban-ts-comment\n                // @ts-ignore\n                ...initialProps.styles,\n                /*#__PURE__*/ react__WEBPACK_IMPORTED_MODULE_1__.createElement(`style`, styleProps)\n            ]\n        };\n    }\n    render() {\n        return /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(next_document__WEBPACK_IMPORTED_MODULE_2__.Html, {\n            lang: \"en\",\n            children: [\n                /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(next_document__WEBPACK_IMPORTED_MODULE_2__.Head, {\n                    children: /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(\"script\", {\n                        async: true,\n                        src: \"https://scripts.simpleanalyticscdn.com/latest.js\"\n                    }, void 0, false, {\n                        fileName: \"E:\\\\Desktop\\\\Riyad\\\\riyad-study\\\\src\\\\pages\\\\_document.tsx\",\n                        lineNumber: 39,\n                        columnNumber: 11\n                    }, this)\n                }, void 0, false, {\n                    fileName: \"E:\\\\Desktop\\\\Riyad\\\\riyad-study\\\\src\\\\pages\\\\_document.tsx\",\n                    lineNumber: 38,\n                    columnNumber: 9\n                }, this),\n                /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(\"body\", {\n                    children: [\n                        /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(next_document__WEBPACK_IMPORTED_MODULE_2__.Main, {}, void 0, false, {\n                            fileName: \"E:\\\\Desktop\\\\Riyad\\\\riyad-study\\\\src\\\\pages\\\\_document.tsx\",\n                            lineNumber: 42,\n                            columnNumber: 11\n                        }, this),\n                        /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(next_document__WEBPACK_IMPORTED_MODULE_2__.NextScript, {}, void 0, false, {\n                            fileName: \"E:\\\\Desktop\\\\Riyad\\\\riyad-study\\\\src\\\\pages\\\\_document.tsx\",\n                            lineNumber: 43,\n                            columnNumber: 11\n                        }, this)\n                    ]\n                }, void 0, true, {\n                    fileName: \"E:\\\\Desktop\\\\Riyad\\\\riyad-study\\\\src\\\\pages\\\\_document.tsx\",\n                    lineNumber: 41,\n                    columnNumber: 9\n                }, this)\n            ]\n        }, void 0, true, {\n            fileName: \"E:\\\\Desktop\\\\Riyad\\\\riyad-study\\\\src\\\\pages\\\\_document.tsx\",\n            lineNumber: 37,\n            columnNumber: 7\n        }, this);\n    }\n}\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (MyDocument);\n\n__webpack_async_result__();\n} catch(e) { __webpack_async_result__(e); } });//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvcGFnZXMvX2RvY3VtZW50LnRzeCIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7OztBQUErQjtBQUN5RDtBQUMxRDtBQUMwQztBQUM5QjtBQUUxQyxNQUFNVSxRQUFRSCwrREFBaUJBO0FBRS9CRCw0Q0FBS0EsQ0FBQztJQUFFLEdBQUdHLHFEQUFXO0lBQUVDO0FBQU07QUFFOUIsTUFBTUMsbUJBQW1CVixzREFBUUE7SUFDL0IsYUFBYVcsZ0JBQWdCQyxHQUFvQixFQUFFO1FBQ2pESCxNQUFNSSxLQUFLO1FBQ1gsTUFBTUMsZUFBZSxNQUFNZCxvRUFBd0IsQ0FBQ1k7UUFDcEQsTUFBTSxFQUFFRyxFQUFFLEVBQUVDLFdBQVcsRUFBRSxHQUFHVCxtRUFBcUJBLENBQUNFO1FBQ2xELE1BQU1RLGFBQWE7WUFDakJGO1lBQ0FHLEtBQUtIO1lBQ0xJLHlCQUF5QjtnQkFDdkJDLFFBQVFKO1lBQ1Y7UUFDRjtRQUVBLE9BQU87WUFDTCxHQUFHRixZQUFZO1lBQ2ZPLFFBQVE7Z0JBQ04sNkRBQTZEO2dCQUM3RCxhQUFhO21CQUNWUCxhQUFhTyxNQUFNOzhCQUN0QnRCLGdEQUFtQixDQUFDLENBQUMsS0FBSyxDQUFDLEVBQUVrQjthQUM5QjtRQUNIO0lBQ0Y7SUFFQU0sU0FBUztRQUNQLHFCQUNFLDhEQUFDdEIsK0NBQUlBO1lBQUN1QixNQUFLOzs4QkFDVCw4REFBQ3RCLCtDQUFJQTs4QkFDSCw0RUFBQ3VCO3dCQUFPQyxLQUFLO3dCQUFDQyxLQUFJOzs7Ozs7Ozs7Ozs4QkFFcEIsOERBQUNDOztzQ0FDQyw4REFBQ3pCLCtDQUFJQTs7Ozs7c0NBQ0wsOERBQUNDLHFEQUFVQTs7Ozs7Ozs7Ozs7Ozs7Ozs7SUFJbkI7QUFDRjtBQUVBLGlFQUFlTSxVQUFVQSxFQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vcml5YWQtYXBwLy4vc3JjL3BhZ2VzL19kb2N1bWVudC50c3g/MTg4ZSJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XHJcbmltcG9ydCBEb2N1bWVudCwgeyBEb2N1bWVudENvbnRleHQsIEh0bWwsIEhlYWQsIE1haW4sIE5leHRTY3JpcHQgfSBmcm9tICduZXh0L2RvY3VtZW50JztcclxuaW1wb3J0IHsgc2V0dXAgfSBmcm9tICd0d2luZCc7XHJcbmltcG9ydCB7IGFzeW5jVmlydHVhbFNoZWV0LCBnZXRTdHlsZVRhZ1Byb3BlcnRpZXMgfSBmcm9tICd0d2luZC9zZXJ2ZXInO1xyXG5pbXBvcnQgdHdpbmRDb25maWcgZnJvbSAnLi4vdHdpbmQuY29uZmlnJztcclxuXHJcbmNvbnN0IHNoZWV0ID0gYXN5bmNWaXJ0dWFsU2hlZXQoKTtcclxuXHJcbnNldHVwKHsgLi4udHdpbmRDb25maWcsIHNoZWV0IH0pO1xyXG5cclxuY2xhc3MgTXlEb2N1bWVudCBleHRlbmRzIERvY3VtZW50IHtcclxuICBzdGF0aWMgYXN5bmMgZ2V0SW5pdGlhbFByb3BzKGN0eDogRG9jdW1lbnRDb250ZXh0KSB7XHJcbiAgICBzaGVldC5yZXNldCgpO1xyXG4gICAgY29uc3QgaW5pdGlhbFByb3BzID0gYXdhaXQgRG9jdW1lbnQuZ2V0SW5pdGlhbFByb3BzKGN0eCk7XHJcbiAgICBjb25zdCB7IGlkLCB0ZXh0Q29udGVudCB9ID0gZ2V0U3R5bGVUYWdQcm9wZXJ0aWVzKHNoZWV0KTtcclxuICAgIGNvbnN0IHN0eWxlUHJvcHMgPSB7XHJcbiAgICAgIGlkLFxyXG4gICAgICBrZXk6IGlkLFxyXG4gICAgICBkYW5nZXJvdXNseVNldElubmVySFRNTDoge1xyXG4gICAgICAgIF9faHRtbDogdGV4dENvbnRlbnQsXHJcbiAgICAgIH0sXHJcbiAgICB9O1xyXG5cclxuICAgIHJldHVybiB7XHJcbiAgICAgIC4uLmluaXRpYWxQcm9wcyxcclxuICAgICAgc3R5bGVzOiBbXHJcbiAgICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIEB0eXBlc2NyaXB0LWVzbGludC9iYW4tdHMtY29tbWVudFxyXG4gICAgICAgIC8vIEB0cy1pZ25vcmVcclxuICAgICAgICAuLi5pbml0aWFsUHJvcHMuc3R5bGVzLFxyXG4gICAgICAgIFJlYWN0LmNyZWF0ZUVsZW1lbnQoYHN0eWxlYCwgc3R5bGVQcm9wcyksXHJcbiAgICAgIF0sXHJcbiAgICB9O1xyXG4gIH1cclxuXHJcbiAgcmVuZGVyKCkge1xyXG4gICAgcmV0dXJuIChcclxuICAgICAgPEh0bWwgbGFuZz1cImVuXCI+XHJcbiAgICAgICAgPEhlYWQ+XHJcbiAgICAgICAgICA8c2NyaXB0IGFzeW5jIHNyYz1cImh0dHBzOi8vc2NyaXB0cy5zaW1wbGVhbmFseXRpY3NjZG4uY29tL2xhdGVzdC5qc1wiIC8+XHJcbiAgICAgICAgPC9IZWFkPlxyXG4gICAgICAgIDxib2R5PlxyXG4gICAgICAgICAgPE1haW4gLz5cclxuICAgICAgICAgIDxOZXh0U2NyaXB0IC8+XHJcbiAgICAgICAgPC9ib2R5PlxyXG4gICAgICA8L0h0bWw+XHJcbiAgICApO1xyXG4gIH1cclxufVxyXG5cclxuZXhwb3J0IGRlZmF1bHQgTXlEb2N1bWVudDtcclxuIl0sIm5hbWVzIjpbIlJlYWN0IiwiRG9jdW1lbnQiLCJIdG1sIiwiSGVhZCIsIk1haW4iLCJOZXh0U2NyaXB0Iiwic2V0dXAiLCJhc3luY1ZpcnR1YWxTaGVldCIsImdldFN0eWxlVGFnUHJvcGVydGllcyIsInR3aW5kQ29uZmlnIiwic2hlZXQiLCJNeURvY3VtZW50IiwiZ2V0SW5pdGlhbFByb3BzIiwiY3R4IiwicmVzZXQiLCJpbml0aWFsUHJvcHMiLCJpZCIsInRleHRDb250ZW50Iiwic3R5bGVQcm9wcyIsImtleSIsImRhbmdlcm91c2x5U2V0SW5uZXJIVE1MIiwiX19odG1sIiwic3R5bGVzIiwiY3JlYXRlRWxlbWVudCIsInJlbmRlciIsImxhbmciLCJzY3JpcHQiLCJhc3luYyIsInNyYyIsImJvZHkiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/pages/_document.tsx\n");

/***/ }),

/***/ "./src/twind.config.js":
/*!*****************************!*\
  !*** ./src/twind.config.js ***!
  \*****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({\n    theme: {\n        extend: {\n            fontFamily: {\n                sans: `Inter, ui-sans-serif, system-ui, -apple-system,\r\n            BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, \"Noto Sans\",\r\n            sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\"`\n            }\n        }\n    }\n});\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvdHdpbmQuY29uZmlnLmpzIiwibWFwcGluZ3MiOiI7Ozs7QUFBQSxpRUFBZTtJQUNiQSxPQUFPO1FBQ0xDLFFBQVE7WUFDTkMsWUFBWTtnQkFDVkMsTUFBTSxDQUFDOztvR0FFcUYsQ0FBQztZQUMvRjtRQUNGO0lBQ0Y7QUFDRixDQUFDLEVBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9yaXlhZC1hcHAvLi9zcmMvdHdpbmQuY29uZmlnLmpzPzAwMmYiXSwic291cmNlc0NvbnRlbnQiOlsiZXhwb3J0IGRlZmF1bHQge1xyXG4gIHRoZW1lOiB7XHJcbiAgICBleHRlbmQ6IHtcclxuICAgICAgZm9udEZhbWlseToge1xyXG4gICAgICAgIHNhbnM6IGBJbnRlciwgdWktc2Fucy1zZXJpZiwgc3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLFxyXG4gICAgICAgICAgICBCbGlua01hY1N5c3RlbUZvbnQsIFwiU2Vnb2UgVUlcIiwgUm9ib3RvLCBcIkhlbHZldGljYSBOZXVlXCIsIEFyaWFsLCBcIk5vdG8gU2Fuc1wiLFxyXG4gICAgICAgICAgICBzYW5zLXNlcmlmLCBcIkFwcGxlIENvbG9yIEVtb2ppXCIsIFwiU2Vnb2UgVUkgRW1vamlcIiwgXCJTZWdvZSBVSSBTeW1ib2xcIiwgXCJOb3RvIENvbG9yIEVtb2ppXCJgLFxyXG4gICAgICB9LFxyXG4gICAgfSxcclxuICB9LFxyXG59O1xyXG4iXSwibmFtZXMiOlsidGhlbWUiLCJleHRlbmQiLCJmb250RmFtaWx5Iiwic2FucyJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/twind.config.js\n");

/***/ }),

/***/ "next/dist/compiled/next-server/pages.runtime.dev.js":
/*!**********************************************************************!*\
  !*** external "next/dist/compiled/next-server/pages.runtime.dev.js" ***!
  \**********************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/compiled/next-server/pages.runtime.dev.js");

/***/ }),

/***/ "react":
/*!************************!*\
  !*** external "react" ***!
  \************************/
/***/ ((module) => {

module.exports = require("react");

/***/ }),

/***/ "react/jsx-dev-runtime":
/*!****************************************!*\
  !*** external "react/jsx-dev-runtime" ***!
  \****************************************/
/***/ ((module) => {

module.exports = require("react/jsx-dev-runtime");

/***/ }),

/***/ "react/jsx-runtime":
/*!************************************!*\
  !*** external "react/jsx-runtime" ***!
  \************************************/
/***/ ((module) => {

module.exports = require("react/jsx-runtime");

/***/ }),

/***/ "path":
/*!***********************!*\
  !*** external "path" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("path");

/***/ }),

/***/ "twind":
/*!************************!*\
  !*** external "twind" ***!
  \************************/
/***/ ((module) => {

module.exports = import("twind");;

/***/ }),

/***/ "twind/server":
/*!*******************************!*\
  !*** external "twind/server" ***!
  \*******************************/
/***/ ((module) => {

module.exports = import("twind/server");;

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next","vendor-chunks/@swc"], () => (__webpack_exec__("./src/pages/_document.tsx")));
module.exports = __webpack_exports__;

})();