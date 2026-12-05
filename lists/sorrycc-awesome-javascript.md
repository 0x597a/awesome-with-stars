# Awesome JavaScript

[![Awesome](https://cdn.jsdelivr.net/gh/sindresorhus/awesome@d7305f38d29fed78fa85652e3a63e154dd8e8829/media/badge.svg)](https://github.com/sorrycc/awesome-javascript/)

A curated list of libraries, tools, and learning resources for JavaScript and TypeScript.

**💰 Paid** indicates paid options, including resources with a free tier. **📦 Archived** indicates that the GitHub repository is archived.

## Contents

* [Build and Packaging](#build-and-packaging)
  * [Package Managers](#package-managers)
  * [Component Management](#component-management)
  * [Loaders](#loaders)
  * [Transpilers](#transpilers)
  * [Bundlers](#bundlers)
  * [Minimizers](#minimizers)
  * [Type Checkers](#type-checkers)
* [Testing and Code Quality](#testing-and-code-quality)
  * [Testing Frameworks](#testing-frameworks)
  * [Assertions and Test Utilities](#assertions-and-test-utilities)
  * [Coverage](#coverage)
  * [Test Runners and Browser Automation](#test-runners-and-browser-automation)
  * [QA Tools](#qa-tools)
  * [Benchmark](#benchmark)
* [Application Development](#application-development)
  * [MVC Frameworks and Libraries](#mvc-frameworks-and-libraries)
  * [Node-Powered CMS Frameworks](#node-powered-cms-frameworks)
  * [Templating Engines](#templating-engines)
  * [Routing](#routing)
  * [Streaming](#streaming)
  * [Generators](#generators)
  * [Game Engines](#game-engines)
* [Data Visualization](#data-visualization)
  * [Timeline](#timeline)
  * [Spreadsheet](#spreadsheet)
  * [Maps](#maps)
* [Documentation](#documentation)
* [Utilities](#utilities)
  * [Files](#files)
  * [Functional Programming](#functional-programming)
  * [Reactive Programming](#reactive-programming)
  * [Data Structure](#data-structure)
  * [Date](#date)
  * [String](#string)
  * [Number](#number)
  * [Storage](#storage)
  * [Color](#color)
  * [i18n And l10n](#i18n-and-l10n)
  * [Control Flow](#control-flow)
  * [Security](#security)
  * [Log](#log)
  * [RegExp](#regexp)
  * [Browser Detection](#browser-detection)
  * [Operating System](#operating-system)
  * [Web Worker](#web-worker)
* [Networking and Data](#networking-and-data)
  * [API](#api)
  * [SDK](#sdk)
  * [Full Text Search](#full-text-search)
  * [ORM](#orm)
  * [WebSockets](#websockets)
* [Machine Learning and AI](#machine-learning-and-ai)
  * [Machine Learning](#machine-learning)
  * [Vision Detection](#vision-detection)
  * [Generative AI](#generative-ai)
* [UI and Media](#ui-and-media)
  * [Editors](#editors)
  * [Code Highlighting](#code-highlighting)
  * [Loading Status](#loading-status)
  * [Validation](#validation)
  * [Keyboard Wrappers](#keyboard-wrappers)
  * [Gesture](#gesture)
  * [Voice Command](#voice-command)
  * [Tours And Guides](#tours-and-guides)
  * [Notifications](#notifications)
  * [Sliders](#sliders)
  * [Range Sliders](#range-sliders)
  * [Form Widgets](#form-widgets)
    * [Input](#input)
    * [Calendar](#calendar)
    * [Select](#select)
    * [File Uploader](#file-uploader)
    * [Other](#other)
  * [Tooltips](#tooltips)
  * [Modals and Popups](#modals-and-popups)
  * [Scroll](#scroll)
  * [Menu](#menu)
  * [Table/Grid](#tablegrid)
  * [UI Frameworks](#ui-frameworks)
  * [Boilerplates](#boilerplates)
  * [Images](#images)
    * [Image Processing](#image-processing)
  * [Video/Audio](#videoaudio)
  * [Typography](#typography)
  * [Animations](#animations)
* [Learning and References](#learning-and-references)
  * [ES6](#es6)
  * [Worth Reading](#worth-reading)
  * [Other Awesome Lists](#other-awesome-lists)
* [Misc](#misc)
* [Contributing](#contributing)
* [License](#license)

----

## Build and Packaging

### Package Managers

* [npm ![GitHub Repo Stars](https://img.shields.io/github/stars/npm/cli) ![GitHub last commit](https://img.shields.io/github/last-commit/npm/cli)](https://github.com/npm/cli) - the package manager for JavaScript
* [Bower ![GitHub Repo Stars](https://img.shields.io/github/stars/bower/bower) ![GitHub last commit](https://img.shields.io/github/last-commit/bower/bower)](https://github.com/bower/bower) - A package manager for the web
* [component ![GitHub Repo Stars](https://img.shields.io/github/stars/componentjs/component) ![GitHub last commit](https://img.shields.io/github/last-commit/componentjs/component)](https://github.com/componentjs/component) **📦 Archived** - frontend package manager and build tool for modular web applications
* [spm ![GitHub Repo Stars](https://img.shields.io/github/stars/spmjs/spm) ![GitHub last commit](https://img.shields.io/github/last-commit/spmjs/spm)](https://github.com/spmjs/spm) **📦 Archived** - Brand new static package manager.
* [jam ![GitHub Repo Stars](https://img.shields.io/github/stars/caolan/jam) ![GitHub last commit](https://img.shields.io/github/last-commit/caolan/jam)](https://github.com/caolan/jam) **📦 Archived** - JavaScript package manager - using a browser-focused and RequireJS compatible repository
* [jspm ![GitHub Repo Stars](https://img.shields.io/github/stars/jspm/jspm) ![GitHub last commit](https://img.shields.io/github/last-commit/jspm/jspm)](https://github.com/jspm/jspm) - Import Map Package Manager
* [Ender ![GitHub Repo Stars](https://img.shields.io/github/stars/ender-js/Ender) ![GitHub last commit](https://img.shields.io/github/last-commit/ender-js/Ender)](https://github.com/ender-js/Ender) **📦 Archived** - the no-library library: open module JavaScript framework
* [volo ![GitHub Repo Stars](https://img.shields.io/github/stars/volojs/volo) ![GitHub last commit](https://img.shields.io/github/last-commit/volojs/volo)](https://github.com/volojs/volo) - Create front end projects from templates, add dependencies, and automate the resulting projects
* [Duo ![GitHub Repo Stars](https://img.shields.io/github/stars/duojs/duo) ![GitHub last commit](https://img.shields.io/github/last-commit/duojs/duo)](https://github.com/duojs/duo) **📦 Archived** - A next-generation package manager for the front-end
* [yarn ![GitHub Repo Stars](https://img.shields.io/github/stars/yarnpkg/berry) ![GitHub last commit](https://img.shields.io/github/last-commit/yarnpkg/berry)](https://github.com/yarnpkg/berry) - Active development trunk for Yarn
* [pnpm ![GitHub Repo Stars](https://img.shields.io/github/stars/pnpm/pnpm) ![GitHub last commit](https://img.shields.io/github/last-commit/pnpm/pnpm)](https://github.com/pnpm/pnpm) - Fast, disk space efficient package manager
* [bun ![GitHub Repo Stars](https://img.shields.io/github/stars/oven-sh/bun) ![GitHub last commit](https://img.shields.io/github/last-commit/oven-sh/bun)](https://github.com/oven-sh/bun) - Incredibly fast JavaScript runtime, bundler, test runner, and package manager – all in one

### Component Management

* [Bit ![GitHub Repo Stars](https://img.shields.io/github/stars/teambit/bit) ![GitHub last commit](https://img.shields.io/github/last-commit/teambit/bit)](https://github.com/teambit/bit) **💰 Paid** - AI-powered development workspaces with reusable components, architectural clarity and zero overhead.

### Loaders

* [RequireJS ![GitHub Repo Stars](https://img.shields.io/github/stars/requirejs/requirejs) ![GitHub last commit](https://img.shields.io/github/last-commit/requirejs/requirejs)](https://github.com/requirejs/requirejs) - A file and module loader for JavaScript
* [SeaJS ![GitHub Repo Stars](https://img.shields.io/github/stars/seajs/seajs) ![GitHub last commit](https://img.shields.io/github/last-commit/seajs/seajs)](https://github.com/seajs/seajs) - A Module Loader for the Web
* [HeadJS ![GitHub Repo Stars](https://img.shields.io/github/stars/headjs/headjs) ![GitHub last commit](https://img.shields.io/github/last-commit/headjs/headjs)](https://github.com/headjs/headjs) **📦 Archived** - The only script in your HEAD.
* [script.js ![GitHub Repo Stars](https://img.shields.io/github/stars/ded/script.js) ![GitHub last commit](https://img.shields.io/github/last-commit/ded/script.js)](https://github.com/ded/script.js) - Asyncronous JavaScript loader and dependency manager
* [systemjs ![GitHub Repo Stars](https://img.shields.io/github/stars/systemjs/systemjs) ![GitHub last commit](https://img.shields.io/github/last-commit/systemjs/systemjs)](https://github.com/systemjs/systemjs) - Dynamic ES module loader
* [LodJS ![GitHub Repo Stars](https://img.shields.io/github/stars/yanhaijing/lodjs) ![GitHub last commit](https://img.shields.io/github/last-commit/yanhaijing/lodjs)](https://github.com/yanhaijing/lodjs) - A JavaScript module loader based on AMD. To date, the best implementation with the best understanding of AMD.
* [ESL ![GitHub Repo Stars](https://img.shields.io/github/stars/ecomfe/esl) ![GitHub last commit](https://img.shields.io/github/last-commit/ecomfe/esl)](https://github.com/ecomfe/esl) - enterprise standard loader
* [modulejs ![GitHub Repo Stars](https://img.shields.io/github/stars/lrsjng/modulejs) ![GitHub last commit](https://img.shields.io/github/last-commit/lrsjng/modulejs)](https://github.com/lrsjng/modulejs) - Lightweight JavaScript module system.

### Transpilers

* [SWC ![GitHub Repo Stars](https://img.shields.io/github/stars/swc-project/swc) ![GitHub last commit](https://img.shields.io/github/last-commit/swc-project/swc)](https://github.com/swc-project/swc) - Rust-based platform for the Web
* [Babel ![GitHub Repo Stars](https://img.shields.io/github/stars/babel/babel) ![GitHub last commit](https://img.shields.io/github/last-commit/babel/babel)](https://github.com/babel/babel) - A compiler for writing next generation JavaScript.
* [Traceur compiler ![GitHub Repo Stars](https://img.shields.io/github/stars/google/traceur-compiler) ![GitHub last commit](https://img.shields.io/github/last-commit/google/traceur-compiler)](https://github.com/google/traceur-compiler) **📦 Archived** - A JavaScript.next-to-JavaScript-of-today compiler

### Bundlers

* [webpack ![GitHub Repo Stars](https://img.shields.io/github/stars/webpack/webpack) ![GitHub last commit](https://img.shields.io/github/last-commit/webpack/webpack)](https://github.com/webpack/webpack) - A bundler for javascript and friends. Packs many modules into a few bundled assets. Code Splitting allows for loading parts of the application on demand. Through "loaders", modules can be CommonJs, AMD, ES6 modules, CSS, Images, JSON, Coffeescript, LESS, ... and your custom stuff.
* [Rollup ![GitHub Repo Stars](https://img.shields.io/github/stars/rollup/rollup) ![GitHub last commit](https://img.shields.io/github/last-commit/rollup/rollup)](https://github.com/rollup/rollup) - Next-generation ES module bundler
* [Brunch ![GitHub Repo Stars](https://img.shields.io/github/stars/brunch/brunch) ![GitHub last commit](https://img.shields.io/github/last-commit/brunch/brunch)](https://github.com/brunch/brunch) - Web applications made easy. Since 2011.
* [Parcel ![GitHub Repo Stars](https://img.shields.io/github/stars/parcel-bundler/parcel) ![GitHub last commit](https://img.shields.io/github/last-commit/parcel-bundler/parcel)](https://github.com/parcel-bundler/parcel) - The zero configuration build tool for the web.
* [Microbundle ![GitHub Repo Stars](https://img.shields.io/github/stars/developit/microbundle) ![GitHub last commit](https://img.shields.io/github/last-commit/developit/microbundle)](https://github.com/developit/microbundle) - Zero-configuration bundler for tiny modules.
* [FuseBox ![GitHub Repo Stars](https://img.shields.io/github/stars/fuse-box/fuse-box) ![GitHub last commit](https://img.shields.io/github/last-commit/fuse-box/fuse-box)](https://github.com/fuse-box/fuse-box) **📦 Archived** - A blazing fast js bundler/loader with a comprehensive API.
* [Snowpack ![GitHub Repo Stars](https://img.shields.io/github/stars/FredKSchott/snowpack) ![GitHub last commit](https://img.shields.io/github/last-commit/FredKSchott/snowpack)](https://github.com/FredKSchott/snowpack) - ESM-powered frontend build tool. Instant, lightweight, unbundled development.
* [bundle ![GitHub Repo Stars](https://img.shields.io/github/stars/okikio/bundle) ![GitHub last commit](https://img.shields.io/github/last-commit/okikio/bundle)](https://github.com/okikio/bundle) - An online tool to quickly bundle & minify your projects, while viewing the compressed gzip/brotli bundle size, all running locally on your browser.
* [Vite ![GitHub Repo Stars](https://img.shields.io/github/stars/vitejs/vite) ![GitHub last commit](https://img.shields.io/github/last-commit/vitejs/vite)](https://github.com/vitejs/vite) - Next generation frontend tooling. It's fast!
* [browserify ![GitHub Repo Stars](https://img.shields.io/github/stars/browserify/browserify) ![GitHub last commit](https://img.shields.io/github/last-commit/browserify/browserify)](https://github.com/browserify/browserify) - browser-side require() the node.js way

### Minimizers

* [Terser ![GitHub Repo Stars](https://img.shields.io/github/stars/terser/terser) ![GitHub last commit](https://img.shields.io/github/last-commit/terser/terser)](https://github.com/terser/terser) - JavaScript parser, mangler and compressor toolkit for ES6+
* [UglifyJS ![GitHub Repo Stars](https://img.shields.io/github/stars/mishoo/UglifyJS) ![GitHub last commit](https://img.shields.io/github/last-commit/mishoo/UglifyJS)](https://github.com/mishoo/UglifyJS) - JavaScript parser / mangler / compressor / beautifier toolkit

### Type Checkers

* [TypeScript ![GitHub Repo Stars](https://img.shields.io/github/stars/microsoft/TypeScript) ![GitHub last commit](https://img.shields.io/github/last-commit/microsoft/TypeScript)](https://github.com/microsoft/TypeScript) - A superset of JavaScript that compiles to clean JavaScript output.
* [Flow.js ![GitHub Repo Stars](https://img.shields.io/github/stars/meta/flow) ![GitHub last commit](https://img.shields.io/github/last-commit/meta/flow)](https://github.com/meta/flow) - Adds static typing to JavaScript to improve developer productivity and code quality.
* [Hegel ![GitHub Repo Stars](https://img.shields.io/github/stars/JSMonk/hegel) ![GitHub last commit](https://img.shields.io/github/last-commit/JSMonk/hegel)](https://github.com/JSMonk/hegel) **📦 Archived** - An advanced static type checker
* [TypL ![GitHub Repo Stars](https://img.shields.io/github/stars/getify/TypL) ![GitHub last commit](https://img.shields.io/github/last-commit/getify/TypL)](https://github.com/getify/TypL) - The Type Linter for JS

## Testing and Code Quality

### Testing Frameworks

* [mocha ![GitHub Repo Stars](https://img.shields.io/github/stars/mochajs/mocha) ![GitHub last commit](https://img.shields.io/github/last-commit/mochajs/mocha)](https://github.com/mochajs/mocha) - Classic, reliable, trusted test framework for Node.js and the browser
* [jasmine ![GitHub Repo Stars](https://img.shields.io/github/stars/jasmine/jasmine) ![GitHub last commit](https://img.shields.io/github/last-commit/jasmine/jasmine)](https://github.com/jasmine/jasmine) - Simple JavaScript testing framework for browsers and node.js
* [qunit ![GitHub Repo Stars](https://img.shields.io/github/stars/qunitjs/qunit) ![GitHub last commit](https://img.shields.io/github/last-commit/qunitjs/qunit)](https://github.com/qunitjs/qunit) - An easy-to-use JavaScript unit testing framework.
* [jest ![GitHub Repo Stars](https://img.shields.io/github/stars/jestjs/jest) ![GitHub last commit](https://img.shields.io/github/last-commit/jestjs/jest)](https://github.com/jestjs/jest) - Delightful JavaScript Testing.
* [prova ![GitHub Repo Stars](https://img.shields.io/github/stars/azer/prova) ![GitHub last commit](https://img.shields.io/github/last-commit/azer/prova)](https://github.com/azer/prova) - Test runner based on Tape and Browserify
* [Protractor ![GitHub Repo Stars](https://img.shields.io/github/stars/angular/protractor) ![GitHub last commit](https://img.shields.io/github/last-commit/angular/protractor)](https://github.com/angular/protractor) **📦 Archived** - E2E test framework for Angular apps
* [tape ![GitHub Repo Stars](https://img.shields.io/github/stars/tape-testing/tape) ![GitHub last commit](https://img.shields.io/github/last-commit/tape-testing/tape)](https://github.com/tape-testing/tape) - tap-producing test harness for node and browsers
* [TestCafe ![GitHub Repo Stars](https://img.shields.io/github/stars/DevExpress/testcafe) ![GitHub last commit](https://img.shields.io/github/last-commit/DevExpress/testcafe)](https://github.com/DevExpress/testcafe) - A Node.js tool to automate end-to-end web testing.
* [ava ![GitHub Repo Stars](https://img.shields.io/github/stars/avajs/ava) ![GitHub last commit](https://img.shields.io/github/last-commit/avajs/ava)](https://github.com/avajs/ava) - Node.js test runner that lets you develop with confidence
* [Cypress ![GitHub Repo Stars](https://img.shields.io/github/stars/cypress-io/cypress) ![GitHub last commit](https://img.shields.io/github/last-commit/cypress-io/cypress)](https://github.com/cypress-io/cypress) - Fast, easy and reliable testing for anything that runs in a browser.
* [Suites ![GitHub Repo Stars](https://img.shields.io/github/stars/suites-dev/suites) ![GitHub last commit](https://img.shields.io/github/last-commit/suites-dev/suites)](https://github.com/suites-dev/suites) - A unit testing framework for TypeScript backends working with inversion of control and dependency injection

### Assertions and Test Utilities

* [chai ![GitHub Repo Stars](https://img.shields.io/github/stars/chaijs/chai) ![GitHub last commit](https://img.shields.io/github/last-commit/chaijs/chai)](https://github.com/chaijs/chai) - BDD / TDD assertion framework for node.js and the browser that can be paired with any testing framework.
* [Enzyme ![GitHub Repo Stars](https://img.shields.io/github/stars/enzymejs/enzyme) ![GitHub last commit](https://img.shields.io/github/last-commit/enzymejs/enzyme)](https://github.com/enzymejs/enzyme) - JavaScript Testing utilities for React
* [react testing library ![GitHub Repo Stars](https://img.shields.io/github/stars/testing-library/react-testing-library) ![GitHub last commit](https://img.shields.io/github/last-commit/testing-library/react-testing-library)](https://github.com/testing-library/react-testing-library) - Simple and complete React DOM testing utilities that encourage good testing practices.
* [Sinon.JS ![GitHub Repo Stars](https://img.shields.io/github/stars/sinonjs/sinon) ![GitHub last commit](https://img.shields.io/github/last-commit/sinonjs/sinon)](https://github.com/sinonjs/sinon) - Test spies, stubs and mocks for JavaScript.
* [expect.js ![GitHub Repo Stars](https://img.shields.io/github/stars/Automattic/expect.js) ![GitHub last commit](https://img.shields.io/github/last-commit/Automattic/expect.js)](https://github.com/Automattic/expect.js) - Minimalistic BDD-style assertions for Node.JS and the browser.
* [proxyquire ![GitHub Repo Stars](https://img.shields.io/github/stars/thlorenz/proxyquire) ![GitHub last commit](https://img.shields.io/github/last-commit/thlorenz/proxyquire)](https://github.com/thlorenz/proxyquire) - Proxies nodejs require in order to allow overriding dependencies during testing.
* [Supertest ![GitHub Repo Stars](https://img.shields.io/github/stars/forwardemail/supertest) ![GitHub last commit](https://img.shields.io/github/last-commit/forwardemail/supertest)](https://github.com/forwardemail/supertest) - Super-agent driven library for testing node.js HTTP servers using a fluent API.
* [Pocket Mocker ![GitHub Repo Stars](https://img.shields.io/github/stars/tianchangNorth/pocket-mocker) ![GitHub last commit](https://img.shields.io/github/last-commit/tianchangNorth/pocket-mocker)](https://github.com/tianchangNorth/pocket-mocker) - In-page HTTP controller for frontend development. Intercept, modify, and simulate API responses directly in the browser.
* [interface-forge ![GitHub Repo Stars](https://img.shields.io/github/stars/Goldziher/interface-forge) ![GitHub last commit](https://img.shields.io/github/last-commit/Goldziher/interface-forge)](https://github.com/Goldziher/interface-forge) - Graceful mock-data generation using TypeScript

### Coverage

* [istanbul ![GitHub Repo Stars](https://img.shields.io/github/stars/gotwarlost/istanbul) ![GitHub last commit](https://img.shields.io/github/last-commit/gotwarlost/istanbul)](https://github.com/gotwarlost/istanbul) **📦 Archived** - Yet another JS code coverage tool that computes statement, line, function and branch coverage with module loader hooks to transparently add coverage when running tests. Supports all JS coverage use cases including unit tests, server side functional tests and browser tests. Built for scale.
* [blanket ![GitHub Repo Stars](https://img.shields.io/github/stars/alex-seville/blanket) ![GitHub last commit](https://img.shields.io/github/last-commit/alex-seville/blanket)](https://github.com/alex-seville/blanket) - A simple code coverage library for javascript.  Designed to be easy to install and use, for both browser and nodejs.
* [JSCover ![GitHub Repo Stars](https://img.shields.io/github/stars/tntim96/JSCover) ![GitHub last commit](https://img.shields.io/github/last-commit/tntim96/JSCover)](https://github.com/tntim96/JSCover) - A JavaScript Code Coverage Tool that measures line, branch and function coverage

### Test Runners and Browser Automation

* [phantomjs ![GitHub Repo Stars](https://img.shields.io/github/stars/ariya/phantomjs) ![GitHub last commit](https://img.shields.io/github/last-commit/ariya/phantomjs)](https://github.com/ariya/phantomjs) **📦 Archived** - Scriptable Headless Browser
* [slimerjs ![GitHub Repo Stars](https://img.shields.io/github/stars/laurentj/slimerjs) ![GitHub last commit](https://img.shields.io/github/last-commit/laurentj/slimerjs)](https://github.com/laurentj/slimerjs) - A scriptable browser like PhantomJS, based on Firefox
* [casperjs ![GitHub Repo Stars](https://img.shields.io/github/stars/casperjs/casperjs) ![GitHub last commit](https://img.shields.io/github/last-commit/casperjs/casperjs)](https://github.com/casperjs/casperjs) **📦 Archived** - CasperJS is no longer actively maintained. Navigation scripting and testing utility for PhantomJS and SlimerJS
* [zombie ![GitHub Repo Stars](https://img.shields.io/github/stars/assaf/zombie) ![GitHub last commit](https://img.shields.io/github/last-commit/assaf/zombie)](https://github.com/assaf/zombie) **📦 Archived** - Insanely fast, full-stack, headless browser testing using node.js
* [totoro ![GitHub Repo Stars](https://img.shields.io/github/stars/totorojs/totoro) ![GitHub last commit](https://img.shields.io/github/last-commit/totorojs/totoro)](https://github.com/totorojs/totoro) - A simple and stable cross-browser testing tool.
* [karma ![GitHub Repo Stars](https://img.shields.io/github/stars/karma-runner/karma) ![GitHub last commit](https://img.shields.io/github/last-commit/karma-runner/karma)](https://github.com/karma-runner/karma) - Spectacular Test Runner for JavaScript
* [nightwatch ![GitHub Repo Stars](https://img.shields.io/github/stars/nightwatchjs/nightwatch) ![GitHub last commit](https://img.shields.io/github/last-commit/nightwatchjs/nightwatch)](https://github.com/nightwatchjs/nightwatch) - Integrated end-to-end testing framework written in Node.js and using W3C Webdriver API.
* [intern ![GitHub Repo Stars](https://img.shields.io/github/stars/theintern/intern) ![GitHub last commit](https://img.shields.io/github/last-commit/theintern/intern)](https://github.com/theintern/intern) - A next-generation code testing stack for JavaScript.
* [puppeteer ![GitHub Repo Stars](https://img.shields.io/github/stars/puppeteer/puppeteer) ![GitHub last commit](https://img.shields.io/github/last-commit/puppeteer/puppeteer)](https://github.com/puppeteer/puppeteer) - JavaScript API for Chrome and Firefox
* [webdriverio ![GitHub Repo Stars](https://img.shields.io/github/stars/webdriverio/webdriverio) ![GitHub last commit](https://img.shields.io/github/last-commit/webdriverio/webdriverio)](https://github.com/webdriverio/webdriverio) - Next-gen browser and mobile automation test framework for Node.js
* [taiko ![GitHub Repo Stars](https://img.shields.io/github/stars/getgauge/taiko) ![GitHub last commit](https://img.shields.io/github/last-commit/getgauge/taiko)](https://github.com/getgauge/taiko) - A node.js library for testing modern web applications
* [Playwright ![GitHub Repo Stars](https://img.shields.io/github/stars/microsoft/playwright) ![GitHub last commit](https://img.shields.io/github/last-commit/microsoft/playwright)](https://github.com/microsoft/playwright) - A framework for Web Testing and Automation. It allows testing Chromium, Firefox and WebKit with a single API.
* [e2e ![GitHub Repo Stars](https://img.shields.io/github/stars/e2e-inc/e2e) ![GitHub last commit](https://img.shields.io/github/last-commit/e2e-inc/e2e)](https://github.com/e2e-inc/e2e) - Next generation e2e testing framework for web and mobile apps.

### QA Tools

* [prettier ![GitHub Repo Stars](https://img.shields.io/github/stars/prettier/prettier) ![GitHub last commit](https://img.shields.io/github/last-commit/prettier/prettier)](https://github.com/prettier/prettier) - An opinionated code formatter.
* [JSHint ![GitHub Repo Stars](https://img.shields.io/github/stars/jshint/jshint) ![GitHub last commit](https://img.shields.io/github/last-commit/jshint/jshint)](https://github.com/jshint/jshint) - A tool that helps to detect errors and potential problems in your JavaScript code.
* [jsfmt ![GitHub Repo Stars](https://img.shields.io/github/stars/rdio/jsfmt) ![GitHub last commit](https://img.shields.io/github/last-commit/rdio/jsfmt)](https://github.com/rdio/jsfmt) - For formatting, searching, and rewriting JavaScript.
* [jsinspect ![GitHub Repo Stars](https://img.shields.io/github/stars/danielstjules/jsinspect) ![GitHub last commit](https://img.shields.io/github/last-commit/danielstjules/jsinspect)](https://github.com/danielstjules/jsinspect) - Detect copy-pasted and structurally similar code.
* [buddy.js ![GitHub Repo Stars](https://img.shields.io/github/stars/danielstjules/buddy.js) ![GitHub last commit](https://img.shields.io/github/last-commit/danielstjules/buddy.js)](https://github.com/danielstjules/buddy.js) - Magic number detection for JavaScript.
* [ESLint ![GitHub Repo Stars](https://img.shields.io/github/stars/eslint/eslint) ![GitHub last commit](https://img.shields.io/github/last-commit/eslint/eslint)](https://github.com/eslint/eslint) - Find and fix problems in your JavaScript code.
* [JSLint ![GitHub Repo Stars](https://img.shields.io/github/stars/jslint-org/jslint) ![GitHub last commit](https://img.shields.io/github/last-commit/jslint-org/jslint)](https://github.com/jslint-org/jslint) - The JavaScript Code Quality and Coverage Tool.
* [JavaScript Standard Style ![GitHub Repo Stars](https://img.shields.io/github/stars/standard/standard) ![GitHub last commit](https://img.shields.io/github/last-commit/standard/standard)](https://github.com/standard/standard) - JavaScript Style Guide, with linter & automatic code fixer.
* [Pre-evaluate code at buildtime ![GitHub Repo Stars](https://img.shields.io/github/stars/kentcdodds/preval.macro) ![GitHub last commit](https://img.shields.io/github/last-commit/kentcdodds/preval.macro)](https://github.com/kentcdodds/preval.macro) - Pre-evaluate code at build-time with babel-macros.
* [JS-Beautifier ![GitHub Repo Stars](https://img.shields.io/github/stars/beautifier/js-beautify) ![GitHub last commit](https://img.shields.io/github/last-commit/beautifier/js-beautify)](https://github.com/beautifier/js-beautify) - Beautifier for javascript.
* [husky ![GitHub Repo Stars](https://img.shields.io/github/stars/typicode/husky) ![GitHub last commit](https://img.shields.io/github/last-commit/typicode/husky)](https://github.com/typicode/husky) - Git hooks made easy.
* [Rev-dep ![GitHub Repo Stars](https://img.shields.io/github/stars/jayu/rev-dep) ![GitHub last commit](https://img.shields.io/github/last-commit/jayu/rev-dep)](https://github.com/jayu/rev-dep) - Dependency analysis and optimization toolkit for modern JavaScript and TypeScript codebases. Enforce dependency graph hygiene and remove unused code with a very fast CLI.
* [fallow ![GitHub Repo Stars](https://img.shields.io/github/stars/fallow-rs/fallow) ![GitHub last commit](https://img.shields.io/github/last-commit/fallow-rs/fallow)](https://github.com/fallow-rs/fallow) - Codebase intelligence for TypeScript and JavaScript. Health, complexity hotspots, duplication, architecture boundaries, circular dependencies, design-system drift, and unused code, from one graph. CLI, GitHub Action, LSP, MCP, and VS Code. Rust, MIT licensed.

### Benchmark

* [benchmark.js ![GitHub Repo Stars](https://img.shields.io/github/stars/bestiejs/benchmark.js) ![GitHub last commit](https://img.shields.io/github/last-commit/bestiejs/benchmark.js)](https://github.com/bestiejs/benchmark.js) **📦 Archived** - A benchmarking library. As used on jsPerf.com.
* [matcha ![GitHub Repo Stars](https://img.shields.io/github/stars/logicalparadox/matcha) ![GitHub last commit](https://img.shields.io/github/last-commit/logicalparadox/matcha)](https://github.com/logicalparadox/matcha) - A caffeine driven, simplistic approach to benchmarking.
* [bencher ![GitHub Repo Stars](https://img.shields.io/github/stars/bencherdev/bencher) ![GitHub last commit](https://img.shields.io/github/last-commit/bencherdev/bencher)](https://github.com/bencherdev/bencher) - Continuous Benchmarking

## Application Development

### MVC Frameworks and Libraries

* [angular.js ![GitHub Repo Stars](https://img.shields.io/github/stars/angular/angular.js) ![GitHub last commit](https://img.shields.io/github/last-commit/angular/angular.js)](https://github.com/angular/angular.js) **📦 Archived** - HTML enhanced for web apps!
* [angular ![GitHub Repo Stars](https://img.shields.io/github/stars/angular/angular) ![GitHub last commit](https://img.shields.io/github/last-commit/angular/angular)](https://github.com/angular/angular) - Deliver web apps with confidence.
* [aurelia ![GitHub Repo Stars](https://img.shields.io/github/stars/aurelia/aurelia) ![GitHub last commit](https://img.shields.io/github/last-commit/aurelia/aurelia)](https://github.com/aurelia/aurelia) - A standards-based, front-end framework designed for high-performing, ambitious applications.
* [backbone ![GitHub Repo Stars](https://img.shields.io/github/stars/jashkenas/backbone) ![GitHub last commit](https://img.shields.io/github/last-commit/jashkenas/backbone)](https://github.com/jashkenas/backbone) - Give your JS App some Backbone with Models, Views, Collections, and Events.
* [ember.js ![GitHub Repo Stars](https://img.shields.io/github/stars/emberjs/ember.js) ![GitHub last commit](https://img.shields.io/github/last-commit/emberjs/ember.js)](https://github.com/emberjs/ember.js) - A JavaScript framework for creating ambitious web applications.
* [meteor ![GitHub Repo Stars](https://img.shields.io/github/stars/meteor/meteor) ![GitHub last commit](https://img.shields.io/github/last-commit/meteor/meteor)](https://github.com/meteor/meteor) - The JavaScript App Platform.
* [ractive ![GitHub Repo Stars](https://img.shields.io/github/stars/ractivejs/ractive) ![GitHub last commit](https://img.shields.io/github/last-commit/ractivejs/ractive)](https://github.com/ractivejs/ractive) - Next-generation DOM manipulation.
* [Vue ![GitHub Repo Stars](https://img.shields.io/github/stars/vuejs/core) ![GitHub last commit](https://img.shields.io/github/last-commit/vuejs/core)](https://github.com/vuejs/core) - A progressive, incrementally-adoptable JavaScript framework for building UI on the web.
* [svelte ![GitHub Repo Stars](https://img.shields.io/github/stars/sveltejs/svelte) ![GitHub last commit](https://img.shields.io/github/last-commit/sveltejs/svelte)](https://github.com/sveltejs/svelte) - web development for the rest of us.
* [knockout ![GitHub Repo Stars](https://img.shields.io/github/stars/knockout/knockout) ![GitHub last commit](https://img.shields.io/github/last-commit/knockout/knockout)](https://github.com/knockout/knockout) - Knockout makes it easier to create rich, responsive UIs with JavaScript.
* [spine ![GitHub Repo Stars](https://img.shields.io/github/stars/spine/spine) ![GitHub last commit](https://img.shields.io/github/last-commit/spine/spine)](https://github.com/spine/spine) **📦 Archived** - Lightweight MVC library for building JavaScript applications.
* [espresso.js ![GitHub Repo Stars](https://img.shields.io/github/stars/akrymski/espresso.js) ![GitHub last commit](https://img.shields.io/github/last-commit/akrymski/espresso.js)](https://github.com/akrymski/espresso.js) - Super minimal MVC library.
* [canjs ![GitHub Repo Stars](https://img.shields.io/github/stars/canjs/canjs) ![GitHub last commit](https://img.shields.io/github/last-commit/canjs/canjs)](https://github.com/canjs/canjs) - Build CRUD apps in fewer lines of code.
* [React ![GitHub Repo Stars](https://img.shields.io/github/stars/react/react) ![GitHub last commit](https://img.shields.io/github/last-commit/react/react)](https://github.com/react/react) - The library for web and native user interfaces.
* [hyperapp ![GitHub Repo Stars](https://img.shields.io/github/stars/hyperapp/hyperapp) ![GitHub last commit](https://img.shields.io/github/last-commit/hyperapp/hyperapp)](https://github.com/hyperapp/hyperapp) - 1kB-ish JavaScript framework for building hypertext applications.
* [preact ![GitHub Repo Stars](https://img.shields.io/github/stars/preactjs/preact) ![GitHub last commit](https://img.shields.io/github/last-commit/preactjs/preact)](https://github.com/preactjs/preact) - Fast 3kB React alternative with the same modern API. Components & Virtual DOM.
* [nativescript ![GitHub Repo Stars](https://img.shields.io/github/stars/NativeScript/NativeScript) ![GitHub last commit](https://img.shields.io/github/last-commit/NativeScript/NativeScript)](https://github.com/NativeScript/NativeScript) - Write Native with TypeScript.
* [react-native ![GitHub Repo Stars](https://img.shields.io/github/stars/react/react-native) ![GitHub last commit](https://img.shields.io/github/last-commit/react/react-native)](https://github.com/react/react-native) - A framework for building native applications using React.
* [riot ![GitHub Repo Stars](https://img.shields.io/github/stars/riot/riot) ![GitHub last commit](https://img.shields.io/github/last-commit/riot/riot)](https://github.com/riot/riot) - Simple and elegant component-based UI library.
* [thorax ![GitHub Repo Stars](https://img.shields.io/github/stars/walmartlabs/thorax) ![GitHub last commit](https://img.shields.io/github/last-commit/walmartlabs/thorax)](https://github.com/walmartlabs/thorax) **📦 Archived** - Strengthening your Backbone.
* [chaplin ![GitHub Repo Stars](https://img.shields.io/github/stars/chaplinjs/chaplin) ![GitHub last commit](https://img.shields.io/github/last-commit/chaplinjs/chaplin)](https://github.com/chaplinjs/chaplin) **📦 Archived** - HTML5 application architecture using Backbone.js.
* [marionette ![GitHub Repo Stars](https://img.shields.io/github/stars/marionettejs/marionette) ![GitHub last commit](https://img.shields.io/github/last-commit/marionettejs/marionette)](https://github.com/marionettejs/marionette) - A JavaScript library for structured interfaces, with explicit ownership and lifecycle.
* [ripple ![GitHub Repo Stars](https://img.shields.io/github/stars/ripplejs/ripple) ![GitHub last commit](https://img.shields.io/github/last-commit/ripplejs/ripple)](https://github.com/ripplejs/ripple) - A tiny foundation for building reactive views.
* [rivets ![GitHub Repo Stars](https://img.shields.io/github/stars/mikeric/rivets) ![GitHub last commit](https://img.shields.io/github/last-commit/mikeric/rivets)](https://github.com/mikeric/rivets) - A lightweight data binding library.
* [derby ![GitHub Repo Stars](https://img.shields.io/github/stars/derbyjs/derby) ![GitHub last commit](https://img.shields.io/github/last-commit/derbyjs/derby)](https://github.com/derbyjs/derby) - MVC framework making it easy to write realtime, collaborative applications that run in both Node.js and browsers.
* [way.js ![GitHub Repo Stars](https://img.shields.io/github/stars/gwendall/way.js) ![GitHub last commit](https://img.shields.io/github/last-commit/gwendall/way.js)](https://github.com/gwendall/way.js) - Simple, lightweight, persistent two-way databinding.
* [mithril.js ![GitHub Repo Stars](https://img.shields.io/github/stars/MithrilJS/mithril.js) ![GitHub last commit](https://img.shields.io/github/last-commit/MithrilJS/mithril.js)](https://github.com/MithrilJS/mithril.js) - A JavaScript Framework for Building Brilliant Applications.
* [jsblocks ![GitHub Repo Stars](https://img.shields.io/github/stars/astoilkov/jsblocks) ![GitHub last commit](https://img.shields.io/github/last-commit/astoilkov/jsblocks)](https://github.com/astoilkov/jsblocks) - 2012 UI framework.
* [feathers ![GitHub Repo Stars](https://img.shields.io/github/stars/feathersjs/feathers) ![GitHub last commit](https://img.shields.io/github/last-commit/feathersjs/feathers)](https://github.com/feathersjs/feathers) - The API and real-time application framework.
* [Keo ![GitHub Repo Stars](https://img.shields.io/github/stars/Wildhoney/Keo) ![GitHub last commit](https://img.shields.io/github/last-commit/Wildhoney/Keo)](https://github.com/Wildhoney/Keo) - Plain functions for a more functional Deku approach to creating stateless React components, with functional goodies such as compose, memoize, etc... for free.
* [atvjs ![GitHub Repo Stars](https://img.shields.io/github/stars/emadalam/atvjs) ![GitHub last commit](https://img.shields.io/github/last-commit/emadalam/atvjs)](https://github.com/emadalam/atvjs) - Blazing fast Apple TV application development using pure JavaScript.
* [Alpine.js ![GitHub Repo Stars](https://img.shields.io/github/stars/alpinejs/alpine) ![GitHub last commit](https://img.shields.io/github/last-commit/alpinejs/alpine)](https://github.com/alpinejs/alpine) - A rugged, minimal framework for composing JavaScript behavior in your markup.
* [inferno ![GitHub Repo Stars](https://img.shields.io/github/stars/infernojs/inferno) ![GitHub last commit](https://img.shields.io/github/last-commit/infernojs/inferno)](https://github.com/infernojs/inferno) - An extremely fast, React-like JavaScript library for building modern user interfaces.
* [FoalTS ![GitHub Repo Stars](https://img.shields.io/github/stars/FoalTS/foal) ![GitHub last commit](https://img.shields.io/github/last-commit/FoalTS/foal)](https://github.com/FoalTS/foal) - Full-featured Node.js framework.
* [Lucia ![GitHub Repo Stars](https://img.shields.io/github/stars/aidenybai/lucia) ![GitHub last commit](https://img.shields.io/github/last-commit/aidenybai/lucia)](https://github.com/aidenybai/lucia) **📦 Archived** - 3kb library for tiny web apps.
* [Adonis ![GitHub Repo Stars](https://img.shields.io/github/stars/adonisjs/core) ![GitHub last commit](https://img.shields.io/github/last-commit/adonisjs/core)](https://github.com/adonisjs/core) - A TypeScript-first web framework for building web apps and API servers. It comes with support for testing, modern tooling, an ecosystem of official packages, and more.
* [GrapesJS ![GitHub Repo Stars](https://img.shields.io/github/stars/GrapesJS/grapesjs) ![GitHub last commit](https://img.shields.io/github/last-commit/GrapesJS/grapesjs)](https://github.com/GrapesJS/grapesjs) - Free and Open source Web Builder Framework. Next generation tool for building templates without coding.
* [Rete.js ![GitHub Repo Stars](https://img.shields.io/github/stars/retejs/rete) ![GitHub last commit](https://img.shields.io/github/last-commit/retejs/rete)](https://github.com/retejs/rete) - JavaScript framework for visual programming.
* [litegraph.js ![GitHub Repo Stars](https://img.shields.io/github/stars/jagenjo/litegraph.js) ![GitHub last commit](https://img.shields.io/github/last-commit/jagenjo/litegraph.js)](https://github.com/jagenjo/litegraph.js) - A graph node engine and editor written in Javascript similar to PD or UDK Blueprints, comes with its own editor in HTML5 Canvas2D. The engine can run client side or server side using Node. It allows to export graphs as JSONs to be included in applications independently.
* [Drawflow ![GitHub Repo Stars](https://img.shields.io/github/stars/jerosoler/Drawflow) ![GitHub last commit](https://img.shields.io/github/last-commit/jerosoler/Drawflow)](https://github.com/jerosoler/Drawflow) - Simple flow library.
* [Blockly ![GitHub Repo Stars](https://img.shields.io/github/stars/RaspberryPiFoundation/blockly) ![GitHub last commit](https://img.shields.io/github/last-commit/RaspberryPiFoundation/blockly)](https://github.com/RaspberryPiFoundation/blockly) - The web-based visual programming editor.
* [Million ![GitHub Repo Stars](https://img.shields.io/github/stars/aidenybai/million) ![GitHub last commit](https://img.shields.io/github/last-commit/aidenybai/million)](https://github.com/aidenybai/million) - Optimizing compiler for React.
* [Whatsup ![GitHub Repo Stars](https://img.shields.io/github/stars/whatsup/whatsup) ![GitHub last commit](https://img.shields.io/github/last-commit/whatsup/whatsup)](https://github.com/whatsup/whatsup) - A frontend framework for chillout-mode development.
* [Remult ![GitHub Repo Stars](https://img.shields.io/github/stars/remult/remult) ![GitHub last commit](https://img.shields.io/github/last-commit/remult/remult)](https://github.com/remult/remult) - Full-stack CRUD, simplified, with SSOT TypeScript entities.
* [sprae ![GitHub Repo Stars](https://img.shields.io/github/stars/dy/sprae) ![GitHub last commit](https://img.shields.io/github/last-commit/dy/sprae)](https://github.com/dy/sprae) - Reactive HTML attributes. No build step, signals-based, CSP-safe.
* [pion ![GitHub Repo Stars](https://img.shields.io/github/stars/pionjs/pion) ![GitHub last commit](https://img.shields.io/github/last-commit/pionjs/pion)](https://github.com/pionjs/pion) - React's Hooks API implemented for web components.

### Node-Powered CMS Frameworks

* [KeystoneJS ![GitHub Repo Stars](https://img.shields.io/github/stars/keystonejs/keystone) ![GitHub last commit](https://img.shields.io/github/last-commit/keystonejs/keystone)](https://github.com/keystonejs/keystone) - The superpowered headless CMS for Node.js — built with GraphQL and React.
* [Ghost ![GitHub Repo Stars](https://img.shields.io/github/stars/TryGhost/Ghost) ![GitHub last commit](https://img.shields.io/github/last-commit/TryGhost/Ghost)](https://github.com/TryGhost/Ghost) - Independent technology for modern publishing, memberships, subscriptions and newsletters.
* [Apostrophe ![GitHub Repo Stars](https://img.shields.io/github/stars/apostrophecms/apostrophe) ![GitHub last commit](https://img.shields.io/github/last-commit/apostrophecms/apostrophe)](https://github.com/apostrophecms/apostrophe) - A full-featured, open-source content management framework built with Node.js that empowers organizations by combining in-context editing and headless architecture in a full-stack JS environment.
* [Nodizecms ![GitHub Repo Stars](https://img.shields.io/github/stars/nodize/nodizecms) ![GitHub last commit](https://img.shields.io/github/last-commit/nodize/nodizecms)](https://github.com/nodize/nodizecms) **📦 Archived** - A Node.js CMS written in CoffeeScript, with a user friendly backend.
* [Cody ![GitHub Repo Stars](https://img.shields.io/github/stars/jcoppieters/cody) ![GitHub last commit](https://img.shields.io/github/last-commit/jcoppieters/cody)](https://github.com/jcoppieters/cody) - Javascript Content Management System running on Node.js.
* [PencilBlue ![GitHub Repo Stars](https://img.shields.io/github/stars/pencilblue/pencilblue) ![GitHub last commit](https://img.shields.io/github/last-commit/pencilblue/pencilblue)](https://github.com/pencilblue/pencilblue) - Business class content management for Node.js (plugins, server cluster management, data-driven pages).
* [Strapi ![GitHub Repo Stars](https://img.shields.io/github/stars/strapi/strapi) ![GitHub last commit](https://img.shields.io/github/last-commit/strapi/strapi)](https://github.com/strapi/strapi) - The leading open-source headless CMS. It’s 100% JavaScript/TypeScript, fully customizable, and developer-first.

### Templating Engines

* [mustache.js ![GitHub Repo Stars](https://img.shields.io/github/stars/janl/mustache.js) ![GitHub last commit](https://img.shields.io/github/last-commit/janl/mustache.js)](https://github.com/janl/mustache.js) - Minimal templating with {{mustaches}} in JavaScript.
* [handlebars.js ![GitHub Repo Stars](https://img.shields.io/github/stars/handlebars-lang/handlebars.js) ![GitHub last commit](https://img.shields.io/github/last-commit/handlebars-lang/handlebars.js)](https://github.com/handlebars-lang/handlebars.js) - Minimal templating on steroids.
* [nunjucks ![GitHub Repo Stars](https://img.shields.io/github/stars/mozilla/nunjucks) ![GitHub last commit](https://img.shields.io/github/last-commit/mozilla/nunjucks)](https://github.com/mozilla/nunjucks) - A powerful templating engine with inheritance, asynchronous control, and more (jinja2 inspired).
* [hogan.js ![GitHub Repo Stars](https://img.shields.io/github/stars/twitter/hogan.js) ![GitHub last commit](https://img.shields.io/github/last-commit/twitter/hogan.js)](https://github.com/twitter/hogan.js) - A compiler for the Mustache templating language.
* [doT ![GitHub Repo Stars](https://img.shields.io/github/stars/olado/doT) ![GitHub last commit](https://img.shields.io/github/last-commit/olado/doT)](https://github.com/olado/doT) - The fastest + concise javascript template engine for nodejs and browsers. Partials, custom delimiters and more.
* [dustjs ![GitHub Repo Stars](https://img.shields.io/github/stars/linkedin/dustjs) ![GitHub last commit](https://img.shields.io/github/last-commit/linkedin/dustjs)](https://github.com/linkedin/dustjs) - Asynchronous Javascript templating for the browser and server.
* [eco ![GitHub Repo Stars](https://img.shields.io/github/stars/sstephenson/eco) ![GitHub last commit](https://img.shields.io/github/last-commit/sstephenson/eco)](https://github.com/sstephenson/eco) **📦 Archived** - Embedded CoffeeScript templates.
* [JavaScript-Templates ![GitHub Repo Stars](https://img.shields.io/github/stars/blueimp/JavaScript-Templates) ![GitHub last commit](https://img.shields.io/github/last-commit/blueimp/JavaScript-Templates)](https://github.com/blueimp/JavaScript-Templates) **📦 Archived** - 1KB lightweight, fast & powerful JavaScript templating engine with zero dependencies.
* [t.js ![GitHub Repo Stars](https://img.shields.io/github/stars/jasonmoo/t.js) ![GitHub last commit](https://img.shields.io/github/last-commit/jasonmoo/t.js)](https://github.com/jasonmoo/t.js) - A tiny javascript templating framework in ~400 bytes gzipped.
* [Pug ![GitHub Repo Stars](https://img.shields.io/github/stars/pugjs/pug) ![GitHub last commit](https://img.shields.io/github/last-commit/pugjs/pug)](https://github.com/pugjs/pug) - Robust, elegant, feature rich template engine for Node.js.
* [EJS ![GitHub Repo Stars](https://img.shields.io/github/stars/mde/ejs) ![GitHub last commit](https://img.shields.io/github/last-commit/mde/ejs)](https://github.com/mde/ejs) - Embedded JavaScript templates.
* [xtemplate ![GitHub Repo Stars](https://img.shields.io/github/stars/xtemplate/xtemplate) ![GitHub last commit](https://img.shields.io/github/last-commit/xtemplate/xtemplate)](https://github.com/xtemplate/xtemplate) - eXtensible Template Engine lib for node and the browser.
* [marko ![GitHub Repo Stars](https://img.shields.io/github/stars/marko-js/marko) ![GitHub last commit](https://img.shields.io/github/last-commit/marko-js/marko)](https://github.com/marko-js/marko) - A declarative, HTML-based language that makes building web apps fun.
* [swig ![GitHub Repo Stars](https://img.shields.io/github/stars/paularmstrong/swig) ![GitHub last commit](https://img.shields.io/github/last-commit/paularmstrong/swig)](https://github.com/paularmstrong/swig) **📦 Archived** - Take a swig of the best template engine for JavaScript.
* [HMPL ![GitHub Repo Stars](https://img.shields.io/github/stars/hmpl-language/hmpl) ![GitHub last commit](https://img.shields.io/github/last-commit/hmpl-language/hmpl)](https://github.com/hmpl-language/hmpl) - A lightweight server-oriented template language for JavaScript. Fetch HTML, render it safely, and keep apps dynamic, modern, and small.

### Routing

* [director ![GitHub Repo Stars](https://img.shields.io/github/stars/flatiron/director) ![GitHub last commit](https://img.shields.io/github/last-commit/flatiron/director)](https://github.com/flatiron/director) - a tiny and isomorphic URL router for JavaScript
* [page.js ![GitHub Repo Stars](https://img.shields.io/github/stars/visionmedia/page.js) ![GitHub last commit](https://img.shields.io/github/last-commit/visionmedia/page.js)](https://github.com/visionmedia/page.js) - Micro client-side router inspired by the Express router
* [pathjs ![GitHub Repo Stars](https://img.shields.io/github/stars/mtrpcic/pathjs) ![GitHub last commit](https://img.shields.io/github/last-commit/mtrpcic/pathjs)](https://github.com/mtrpcic/pathjs) - Simple, lightweight routing for web browsers
* [crossroads ![GitHub Repo Stars](https://img.shields.io/github/stars/millermedeiros/crossroads.js) ![GitHub last commit](https://img.shields.io/github/last-commit/millermedeiros/crossroads.js)](https://github.com/millermedeiros/crossroads.js) - JavaScript Routes
* [davis.js ![GitHub Repo Stars](https://img.shields.io/github/stars/olivernn/davis.js) ![GitHub last commit](https://img.shields.io/github/last-commit/olivernn/davis.js)](https://github.com/olivernn/davis.js) - RESTful degradable JavaScript routing using pushState
* [navaid ![GitHub Repo Stars](https://img.shields.io/github/stars/lukeed/navaid) ![GitHub last commit](https://img.shields.io/github/last-commit/lukeed/navaid)](https://github.com/lukeed/navaid) - A navigation aid (aka, router) for the browser in 850 bytes~!
* [speedy-router ![GitHub Repo Stars](https://img.shields.io/github/stars/anonrig/router) ![GitHub last commit](https://img.shields.io/github/last-commit/anonrig/router)](https://github.com/anonrig/router) - The TanStack Router API. Rebuilt for the hot path.

### Streaming

* [Tailor ![GitHub Repo Stars](https://img.shields.io/github/stars/zalando/tailor) ![GitHub last commit](https://img.shields.io/github/last-commit/zalando/tailor)](https://github.com/zalando/tailor) **📦 Archived** - A streaming layout service for front-end microservices
* [Markstream ![GitHub Repo Stars](https://img.shields.io/github/stars/Simon-He95/markstream-vue) ![GitHub last commit](https://img.shields.io/github/last-commit/Simon-He95/markstream-vue)](https://github.com/Simon-He95/markstream-vue) - Multi-framework streaming Markdown renderers for AI apps: Vue/Nuxt, React/Next.js, Octane, SolidJS, Svelte, Angular, and Vue 2. Mermaid, KaTeX, streaming code blocks, SSR, and virtualized histories.

### Generators

* [Gatsby.js ![GitHub Repo Stars](https://img.shields.io/github/stars/gatsbyjs/gatsby) ![GitHub last commit](https://img.shields.io/github/last-commit/gatsbyjs/gatsby)](https://github.com/gatsbyjs/gatsby) - React-based framework with performance, scalability, and security built in.
* [Gridsome ![GitHub Repo Stars](https://img.shields.io/github/stars/gridsome/gridsome) ![GitHub last commit](https://img.shields.io/github/last-commit/gridsome/gridsome)](https://github.com/gridsome/gridsome) - The Jamstack framework for Vue.js
* [Docusaurus ![GitHub Repo Stars](https://img.shields.io/github/stars/meta/docusaurus) ![GitHub last commit](https://img.shields.io/github/last-commit/meta/docusaurus)](https://github.com/meta/docusaurus) - Easy to maintain open source documentation websites.
* [Next.js ![GitHub Repo Stars](https://img.shields.io/github/stars/vercel/next.js) ![GitHub last commit](https://img.shields.io/github/last-commit/vercel/next.js)](https://github.com/vercel/next.js) - The React Framework
* [Lume ![GitHub Repo Stars](https://img.shields.io/github/stars/lumeland/lume) ![GitHub last commit](https://img.shields.io/github/last-commit/lumeland/lume)](https://github.com/lumeland/lume) - Fast and flexible static site generator
* [Astro ![GitHub Repo Stars](https://img.shields.io/github/stars/withastro/astro) ![GitHub last commit](https://img.shields.io/github/last-commit/withastro/astro)](https://github.com/withastro/astro) - The web framework for content-driven websites.
* [Nuxt ![GitHub Repo Stars](https://img.shields.io/github/stars/nuxt/nuxt) ![GitHub last commit](https://img.shields.io/github/last-commit/nuxt/nuxt)](https://github.com/nuxt/nuxt) - The full-stack Vue framework.

### Game Engines

* [A-Frame ![GitHub Repo Stars](https://img.shields.io/github/stars/aframevr/aframe) ![GitHub last commit](https://img.shields.io/github/last-commit/aframevr/aframe)](https://github.com/aframevr/aframe) - Web framework for building virtual reality experiences.
* [Impact ![GitHub Repo Stars](https://img.shields.io/github/stars/phoboslab/impact) ![GitHub last commit](https://img.shields.io/github/last-commit/phoboslab/impact)](https://github.com/phoboslab/impact) - HTML5 Game Engine.
* [GDevelop ![GitHub Repo Stars](https://img.shields.io/github/stars/4ian/GDevelop) ![GitHub last commit](https://img.shields.io/github/last-commit/4ian/GDevelop)](https://github.com/4ian/GDevelop) **💰 Paid** - Open-source, cross-platform 2D/3D/multiplayer game engine designed for everyone.
* [Kaboom.js ![GitHub Repo Stars](https://img.shields.io/github/stars/replit/kaboom) ![GitHub last commit](https://img.shields.io/github/last-commit/replit/kaboom)](https://github.com/replit/kaboom) **📦 Archived** - JavaScript game library.
* [Matter.js ![GitHub Repo Stars](https://img.shields.io/github/stars/liabru/matter-js) ![GitHub last commit](https://img.shields.io/github/last-commit/liabru/matter-js)](https://github.com/liabru/matter-js) - a 2D rigid body physics engine for the web.
* [melonJS ![GitHub Repo Stars](https://img.shields.io/github/stars/melonjs/melonJS) ![GitHub last commit](https://img.shields.io/github/last-commit/melonjs/melonJS)](https://github.com/melonjs/melonJS) - A modern & fully featured HTML5 game engine (2D & 3D) for JavaScript/TypeScript, with WebGL/WebGPU rendering, built-in physics, Tiled map & glTF support and WebAudio.
* [Phaser ![GitHub Repo Stars](https://img.shields.io/github/stars/phaserjs/phaser) ![GitHub last commit](https://img.shields.io/github/last-commit/phaserjs/phaser)](https://github.com/phaserjs/phaser) - A fun, free and fast 2D game framework for making HTML5 games for desktop and mobile web browsers, supporting Canvas and WebGL rendering.
* [PixiJS ![GitHub Repo Stars](https://img.shields.io/github/stars/pixijs/pixijs) ![GitHub last commit](https://img.shields.io/github/last-commit/pixijs/pixijs)](https://github.com/pixijs/pixijs) - The HTML5 Creation Engine: Create beautiful digital content with the fastest, most flexible 2D WebGL renderer.
* [PlayCanvas ![GitHub Repo Stars](https://img.shields.io/github/stars/playcanvas/engine) ![GitHub last commit](https://img.shields.io/github/last-commit/playcanvas/engine)](https://github.com/playcanvas/engine) **💰 Paid** - Open-source web graphics engine built on WebGPU and WebGL2

## Data Visualization

* [d3 ![GitHub Repo Stars](https://img.shields.io/github/stars/d3/d3) ![GitHub last commit](https://img.shields.io/github/last-commit/d3/d3)](https://github.com/d3/d3) - Bring data to life with SVG, Canvas and HTML.
* [metrics-graphics ![GitHub Repo Stars](https://img.shields.io/github/stars/metricsgraphics/metrics-graphics) ![GitHub last commit](https://img.shields.io/github/last-commit/metricsgraphics/metrics-graphics)](https://github.com/metricsgraphics/metrics-graphics) - A library optimized for concise and principled data graphics and layouts.
* [three.js ![GitHub Repo Stars](https://img.shields.io/github/stars/mrdoob/three.js) ![GitHub last commit](https://img.shields.io/github/last-commit/mrdoob/three.js)](https://github.com/mrdoob/three.js) - JavaScript 3D Library.
* [Chart.js ![GitHub Repo Stars](https://img.shields.io/github/stars/chartjs/Chart.js) ![GitHub last commit](https://img.shields.io/github/last-commit/chartjs/Chart.js)](https://github.com/chartjs/Chart.js) - Simple HTML5 Charts using the <canvas> tag.
* [paper.js ![GitHub Repo Stars](https://img.shields.io/github/stars/paperjs/paper.js) ![GitHub last commit](https://img.shields.io/github/last-commit/paperjs/paper.js)](https://github.com/paperjs/paper.js) - The Swiss Army Knife of Vector Graphics Scripting – Scriptographer ported to JavaScript and the browser, using HTML5 Canvas.
* [fabric.js ![GitHub Repo Stars](https://img.shields.io/github/stars/fabricjs/fabric.js) ![GitHub last commit](https://img.shields.io/github/last-commit/fabricjs/fabric.js)](https://github.com/fabricjs/fabric.js) - Javascript Canvas Library, SVG-to-Canvas (& canvas-to-SVG) Parser.
* [peity ![GitHub Repo Stars](https://img.shields.io/github/stars/benpickles/peity) ![GitHub last commit](https://img.shields.io/github/last-commit/benpickles/peity)](https://github.com/benpickles/peity) - Progressive <svg> pie, donut, bar and line charts.
* [raphael ![GitHub Repo Stars](https://img.shields.io/github/stars/DmitryBaranovskiy/raphael) ![GitHub last commit](https://img.shields.io/github/last-commit/DmitryBaranovskiy/raphael)](https://github.com/DmitryBaranovskiy/raphael) - JavaScript Vector Library.
* [echarts ![GitHub Repo Stars](https://img.shields.io/github/stars/apache/echarts) ![GitHub last commit](https://img.shields.io/github/last-commit/apache/echarts)](https://github.com/apache/echarts) - A powerful, interactive charting and data visualization library for browser.
* [visjs ![GitHub Repo Stars](https://img.shields.io/github/stars/visjs/vis-charts) ![GitHub last commit](https://img.shields.io/github/last-commit/visjs/vis-charts)](https://github.com/visjs/vis-charts) - Plug'n play replacement for the dead almende/vis.
* [two.js ![GitHub Repo Stars](https://img.shields.io/github/stars/jonobr1/two.js) ![GitHub last commit](https://img.shields.io/github/last-commit/jonobr1/two.js)](https://github.com/jonobr1/two.js) - A renderer agnostic two-dimensional drawing api for the web.
* [g.raphael ![GitHub Repo Stars](https://img.shields.io/github/stars/DmitryBaranovskiy/g.raphael) ![GitHub last commit](https://img.shields.io/github/last-commit/DmitryBaranovskiy/g.raphael)](https://github.com/DmitryBaranovskiy/g.raphael) - Charts for Raphaël.
* [sigma.js ![GitHub Repo Stars](https://img.shields.io/github/stars/jacomyal/sigma.js) ![GitHub last commit](https://img.shields.io/github/last-commit/jacomyal/sigma.js)](https://github.com/jacomyal/sigma.js) - A JavaScript library aimed at visualizing graphs of thousands of nodes and edges.
* [arbor ![GitHub Repo Stars](https://img.shields.io/github/stars/samizdatco/arbor) ![GitHub last commit](https://img.shields.io/github/last-commit/samizdatco/arbor)](https://github.com/samizdatco/arbor) - a graph visualization library using web workers and jQuery.
* [cubism ![GitHub Repo Stars](https://img.shields.io/github/stars/square/cubism) ![GitHub last commit](https://img.shields.io/github/last-commit/square/cubism)](https://github.com/square/cubism) - Cubism.js: A JavaScript library for time series visualization.
* [dc.js ![GitHub Repo Stars](https://img.shields.io/github/stars/dc-js/dc.js) ![GitHub last commit](https://img.shields.io/github/last-commit/dc-js/dc.js)](https://github.com/dc-js/dc.js) - Multi-Dimensional charting built to work natively with crossfilter rendered with d3.js.
* [envisionjs ![GitHub Repo Stars](https://img.shields.io/github/stars/HumbleSoftware/envisionjs) ![GitHub last commit](https://img.shields.io/github/last-commit/HumbleSoftware/envisionjs)](https://github.com/HumbleSoftware/envisionjs) - Dynamic HTML5 visualization.
* [rickshaw ![GitHub Repo Stars](https://img.shields.io/github/stars/shutterstock/rickshaw) ![GitHub last commit](https://img.shields.io/github/last-commit/shutterstock/rickshaw)](https://github.com/shutterstock/rickshaw) - JavaScript toolkit for creating interactive real-time graphs.
* [flot ![GitHub Repo Stars](https://img.shields.io/github/stars/flot/flot) ![GitHub last commit](https://img.shields.io/github/last-commit/flot/flot)](https://github.com/flot/flot) - Attractive JavaScript charts for jQuery.
* [morris.js ![GitHub Repo Stars](https://img.shields.io/github/stars/morrisjs/morris.js) ![GitHub last commit](https://img.shields.io/github/last-commit/morrisjs/morris.js)](https://github.com/morrisjs/morris.js) - Pretty time-series line graphs.
* [nvd3 ![GitHub Repo Stars](https://img.shields.io/github/stars/novus/nvd3) ![GitHub last commit](https://img.shields.io/github/last-commit/novus/nvd3)](https://github.com/novus/nvd3) - A reusable charting library written in d3.js.
* [svg.js ![GitHub Repo Stars](https://img.shields.io/github/stars/svgdotjs/svg.js) ![GitHub last commit](https://img.shields.io/github/last-commit/svgdotjs/svg.js)](https://github.com/svgdotjs/svg.js) - The lightweight library for manipulating and animating SVG.
* [heatmap.js ![GitHub Repo Stars](https://img.shields.io/github/stars/pa7/heatmap.js) ![GitHub last commit](https://img.shields.io/github/last-commit/pa7/heatmap.js)](https://github.com/pa7/heatmap.js) - JavaScript Library for HTML5 canvas based heatmaps.
* [jquery.sparkline ![GitHub Repo Stars](https://img.shields.io/github/stars/gwatts/jquery.sparkline) ![GitHub last commit](https://img.shields.io/github/last-commit/gwatts/jquery.sparkline)](https://github.com/gwatts/jquery.sparkline) - A plugin for the jQuery javascript library to generate small sparkline charts directly in the browser.
* [trianglify ![GitHub Repo Stars](https://img.shields.io/github/stars/qrohlf/trianglify) ![GitHub last commit](https://img.shields.io/github/last-commit/qrohlf/trianglify)](https://github.com/qrohlf/trianglify) - Algorithmically generated triangle art.
* [d3-cloud ![GitHub Repo Stars](https://img.shields.io/github/stars/jasondavies/d3-cloud) ![GitHub last commit](https://img.shields.io/github/last-commit/jasondavies/d3-cloud)](https://github.com/jasondavies/d3-cloud) - Create word clouds in JavaScript.
* [d4 ![GitHub Repo Stars](https://img.shields.io/github/stars/heavysixer/d4) ![GitHub last commit](https://img.shields.io/github/last-commit/heavysixer/d4)](https://github.com/heavysixer/d4) - A friendly reusable charts DSL for D3.
* [dimple.js ![GitHub Repo Stars](https://img.shields.io/github/stars/pmsi-alignalytics/dimple) ![GitHub last commit](https://img.shields.io/github/last-commit/pmsi-alignalytics/dimple)](https://github.com/pmsi-alignalytics/dimple) - An object-oriented API for business analytics.
* [epoch ![GitHub Repo Stars](https://img.shields.io/github/stars/epochjs/epoch) ![GitHub last commit](https://img.shields.io/github/last-commit/epochjs/epoch)](https://github.com/epochjs/epoch) - A general purpose, real-time visualization library.
* [c3 ![GitHub Repo Stars](https://img.shields.io/github/stars/c3js/c3) ![GitHub last commit](https://img.shields.io/github/last-commit/c3js/c3)](https://github.com/c3js/c3) - A D3-based reusable chart library.
* [BabylonJS ![GitHub Repo Stars](https://img.shields.io/github/stars/BabylonJS/Babylon.js) ![GitHub last commit](https://img.shields.io/github/last-commit/BabylonJS/Babylon.js)](https://github.com/BabylonJS/Babylon.js) - A powerful, beautiful, simple, and open game and rendering engine packed into a friendly JavaScript framework.
* [recharts ![GitHub Repo Stars](https://img.shields.io/github/stars/recharts/recharts) ![GitHub last commit](https://img.shields.io/github/last-commit/recharts/recharts)](https://github.com/recharts/recharts) - Redefined chart library built with React and D3.
* [GraphicsJS ![GitHub Repo Stars](https://img.shields.io/github/stars/AnyChart/GraphicsJS) ![GitHub last commit](https://img.shields.io/github/last-commit/AnyChart/GraphicsJS)](https://github.com/AnyChart/GraphicsJS) - A lightweight JavaScript graphics library with the intuitive API, based on SVG/VML technology.
* [mxGraph ![GitHub Repo Stars](https://img.shields.io/github/stars/jgraph/mxgraph) ![GitHub last commit](https://img.shields.io/github/last-commit/jgraph/mxgraph)](https://github.com/jgraph/mxgraph) **📦 Archived** - A fully client side JavaScript diagramming library.
* [Frappe Charts ![GitHub Repo Stars](https://img.shields.io/github/stars/frappe/charts) ![GitHub last commit](https://img.shields.io/github/last-commit/frappe/charts)](https://github.com/frappe/charts) - Simple, responsive, modern SVG Charts with zero dependencies.
* [Frappe Gantt ![GitHub Repo Stars](https://img.shields.io/github/stars/frappe/gantt) ![GitHub last commit](https://img.shields.io/github/last-commit/frappe/gantt)](https://github.com/frappe/gantt) - Open Source Javascript Gantt.
* [G2 ![GitHub Repo Stars](https://img.shields.io/github/stars/antvis/G2) ![GitHub last commit](https://img.shields.io/github/last-commit/antvis/G2)](https://github.com/antvis/G2) - The concise and progressive visualization grammar.
* [G2Plot ![GitHub Repo Stars](https://img.shields.io/github/stars/antvis/G2Plot) ![GitHub last commit](https://img.shields.io/github/last-commit/antvis/G2Plot)](https://github.com/antvis/G2Plot) - An interactive and responsive charting library based on G2.
* [Cytoscape.js ![GitHub Repo Stars](https://img.shields.io/github/stars/cytoscape/cytoscape.js) ![GitHub last commit](https://img.shields.io/github/last-commit/cytoscape/cytoscape.js)](https://github.com/cytoscape/cytoscape.js) - Graph theory (network) library for visualisation and analysis.
* [WebCola ![GitHub Repo Stars](https://img.shields.io/github/stars/tgdwyer/WebCola) ![GitHub last commit](https://img.shields.io/github/last-commit/tgdwyer/WebCola)](https://github.com/tgdwyer/WebCola) - Javascript constraint-based graph layout.
* [jointjs ![GitHub Repo Stars](https://img.shields.io/github/stars/clientIO/joint) ![GitHub last commit](https://img.shields.io/github/last-commit/clientIO/joint)](https://github.com/clientIO/joint) **💰 Paid** - A proven SVG-based JavaScript diagramming library powering exceptional UIs.
* [vizzu ![GitHub Repo Stars](https://img.shields.io/github/stars/vizzuhq/vizzu-lib) ![GitHub last commit](https://img.shields.io/github/last-commit/vizzuhq/vizzu-lib)](https://github.com/vizzuhq/vizzu-lib) - Library for animated data visualizations and data stories.
* [G6 ![GitHub Repo Stars](https://img.shields.io/github/stars/antvis/G6) ![GitHub last commit](https://img.shields.io/github/last-commit/antvis/G6)](https://github.com/antvis/G6) - A Graph Visualization Framework in JavaScript.
* [Infographic ![GitHub Repo Stars](https://img.shields.io/github/stars/antvis/Infographic) ![GitHub last commit](https://img.shields.io/github/last-commit/antvis/Infographic)](https://github.com/antvis/Infographic) - An Infographic Generation and Rendering Framework, bring words to life with AI!
* [d3-3d ![GitHub Repo Stars](https://img.shields.io/github/stars/Niekes/d3-3d) ![GitHub last commit](https://img.shields.io/github/last-commit/Niekes/d3-3d)](https://github.com/Niekes/d3-3d) - 3D charts and shapes for D3.js. Projects 3D data to plain SVG or canvas, no WebGL needed. TypeScript.
* [amCharts ![GitHub Repo Stars](https://img.shields.io/github/stars/amcharts/amcharts5) ![GitHub last commit](https://img.shields.io/github/last-commit/amcharts/amcharts5)](https://github.com/amcharts/amcharts5) **💰 Paid** - The newest, fastest, and most advanced amCharts charting library for JavaScript and TypeScript apps.
* [Plotly.js ![GitHub Repo Stars](https://img.shields.io/github/stars/plotly/plotly.js) ![GitHub last commit](https://img.shields.io/github/last-commit/plotly/plotly.js)](https://github.com/plotly/plotly.js) - Open-source JavaScript charting library behind Plotly and Dash.

### Timeline

* [TimelineJS v3 ![GitHub Repo Stars](https://img.shields.io/github/stars/NUKnightLab/TimelineJS3) ![GitHub last commit](https://img.shields.io/github/last-commit/NUKnightLab/TimelineJS3)](https://github.com/NUKnightLab/TimelineJS3) - A Storytelling Timeline built in JavaScript.
* [timesheet.js ![GitHub Repo Stars](https://img.shields.io/github/stars/sbstjn/timesheet.js) ![GitHub last commit](https://img.shields.io/github/last-commit/sbstjn/timesheet.js)](https://github.com/sbstjn/timesheet.js) - JavaScript library for HTML5 & CSS3 time sheets.

### Spreadsheet

* [Handsontable ![GitHub Repo Stars](https://img.shields.io/github/stars/handsontable/handsontable) ![GitHub last commit](https://img.shields.io/github/last-commit/handsontable/handsontable)](https://github.com/handsontable/handsontable) **💰 Paid** - JavaScript Data Grid / Data Table with a Spreadsheet Look & Feel. Works with React, Angular, and Vue. Supported by the Handsontable team.
* [Luckysheet ![GitHub Repo Stars](https://img.shields.io/github/stars/mengshukeji/Luckysheet) ![GitHub last commit](https://img.shields.io/github/last-commit/mengshukeji/Luckysheet)](https://github.com/mengshukeji/Luckysheet) **📦 Archived** - Luckysheet upgraded to Univer.
* [Jspreadsheet CE ![GitHub Repo Stars](https://img.shields.io/github/stars/jspreadsheet/ce) ![GitHub last commit](https://img.shields.io/github/last-commit/jspreadsheet/ce)](https://github.com/jspreadsheet/ce) **💰 Paid** - A lightweight JavaScript data grid component for creating interactive data grids with advanced spreadsheet controls.
* [RevoGrid ![GitHub Repo Stars](https://img.shields.io/github/stars/revolist/revogrid) ![GitHub last commit](https://img.shields.io/github/last-commit/revolist/revogrid)](https://github.com/revolist/revogrid) **💰 Paid** - Powerful virtual data table smartsheet with advanced customization. Best features from excel plus incredible performance.

### Maps

* [Leaflet ![GitHub Repo Stars](https://img.shields.io/github/stars/Leaflet/Leaflet) ![GitHub last commit](https://img.shields.io/github/last-commit/Leaflet/Leaflet)](https://github.com/Leaflet/Leaflet) - number one JavaScript library for interactive maps.
* [Cesium ![GitHub Repo Stars](https://img.shields.io/github/stars/CesiumGS/cesium) ![GitHub last commit](https://img.shields.io/github/last-commit/CesiumGS/cesium)](https://github.com/CesiumGS/cesium) - An open-source JavaScript library for world-class 3D globes and maps.
* [gmaps ![GitHub Repo Stars](https://img.shields.io/github/stars/hpneo/gmaps) ![GitHub last commit](https://img.shields.io/github/last-commit/hpneo/gmaps)](https://github.com/hpneo/gmaps) **📦 Archived** - the easiest way to use Google Maps.
* [polymaps ![GitHub Repo Stars](https://img.shields.io/github/stars/simplegeo/polymaps) ![GitHub last commit](https://img.shields.io/github/last-commit/simplegeo/polymaps)](https://github.com/simplegeo/polymaps) - A free JavaScript library for making dynamic, interactive maps in modern web browsers.
* [mapbox.js ![GitHub Repo Stars](https://img.shields.io/github/stars/mapbox/mapbox.js) ![GitHub last commit](https://img.shields.io/github/last-commit/mapbox/mapbox.js)](https://github.com/mapbox/mapbox.js) **📦 Archived** - Mapbox JavaScript API, a Leaflet Plugin.
* [jqvmap ![GitHub Repo Stars](https://img.shields.io/github/stars/10bestdesign/jqvmap) ![GitHub last commit](https://img.shields.io/github/last-commit/10bestdesign/jqvmap)](https://github.com/10bestdesign/jqvmap) - jQuery Vector Map Library
* [OpenLayers ![GitHub Repo Stars](https://img.shields.io/github/stars/openlayers/openlayers) ![GitHub last commit](https://img.shields.io/github/last-commit/openlayers/openlayers)](https://github.com/openlayers/openlayers) - A high-performance, feature-packed library for creating interactive maps on the web.
* [H3js ![GitHub Repo Stars](https://img.shields.io/github/stars/uber/h3) ![GitHub last commit](https://img.shields.io/github/last-commit/uber/h3)](https://github.com/uber/h3) - Hexagonal hierarchical geospatial indexing system.

## Documentation

* [DevDocs ![GitHub Repo Stars](https://img.shields.io/github/stars/freeCodeCamp/devdocs) ![GitHub last commit](https://img.shields.io/github/last-commit/freeCodeCamp/devdocs)](https://github.com/freeCodeCamp/devdocs) - API Documentation Browser.
* [docco ![GitHub Repo Stars](https://img.shields.io/github/stars/jashkenas/docco) ![GitHub last commit](https://img.shields.io/github/last-commit/jashkenas/docco)](https://github.com/jashkenas/docco) - Literate Programming can be Quick and Dirty.
* [styledocco ![GitHub Repo Stars](https://img.shields.io/github/stars/jacobrask/styledocco) ![GitHub last commit](https://img.shields.io/github/last-commit/jacobrask/styledocco)](https://github.com/jacobrask/styledocco) - Automatically generate a style guide from your stylesheets.
* [Ronn ![GitHub Repo Stars](https://img.shields.io/github/stars/rtomayko/ronn) ![GitHub last commit](https://img.shields.io/github/last-commit/rtomayko/ronn)](https://github.com/rtomayko/ronn) - the opposite of roff.
* [dox ![GitHub Repo Stars](https://img.shields.io/github/stars/tj/dox) ![GitHub last commit](https://img.shields.io/github/last-commit/tj/dox)](https://github.com/tj/dox) - JavaScript documentation generator for node using markdown and jsdoc.
* [jsdox ![GitHub Repo Stars](https://img.shields.io/github/stars/sutoiku/jsdox) ![GitHub last commit](https://img.shields.io/github/last-commit/sutoiku/jsdox)](https://github.com/sutoiku/jsdox) - simplified jsdoc 3.
* [ESDoc ![GitHub Repo Stars](https://img.shields.io/github/stars/esdoc/esdoc) ![GitHub last commit](https://img.shields.io/github/last-commit/esdoc/esdoc)](https://github.com/esdoc/esdoc) - Good Documentation for JavaScript.
* [YUIDoc ![GitHub Repo Stars](https://img.shields.io/github/stars/yui/yuidoc) ![GitHub last commit](https://img.shields.io/github/last-commit/yui/yuidoc)](https://github.com/yui/yuidoc) - YUI Javascript Documentation Tool.
* [sphinx ![GitHub Repo Stars](https://img.shields.io/github/stars/sphinx-doc/sphinx) ![GitHub last commit](https://img.shields.io/github/last-commit/sphinx-doc/sphinx)](https://github.com/sphinx-doc/sphinx) - The Sphinx documentation generator.
* [Beautiful docs ![GitHub Repo Stars](https://img.shields.io/github/stars/beautiful-docs/beautiful-docs) ![GitHub last commit](https://img.shields.io/github/last-commit/beautiful-docs/beautiful-docs)](https://github.com/beautiful-docs/beautiful-docs) **📦 Archived** - A beautiful way to read documentation.
* [documentation.js ![GitHub Repo Stars](https://img.shields.io/github/stars/documentationjs/documentation) ![GitHub last commit](https://img.shields.io/github/last-commit/documentationjs/documentation)](https://github.com/documentationjs/documentation) - documentation for modern JavaScript.
* [jsduck ![GitHub Repo Stars](https://img.shields.io/github/stars/senchalabs/jsduck) ![GitHub last commit](https://img.shields.io/github/last-commit/senchalabs/jsduck)](https://github.com/senchalabs/jsduck) - Simple JavaScript Duckumentation generator.
* [codecrumbs ![GitHub Repo Stars](https://img.shields.io/github/stars/CodecrumbsIO/codecrumbs) ![GitHub last commit](https://img.shields.io/github/last-commit/CodecrumbsIO/codecrumbs)](https://github.com/CodecrumbsIO/codecrumbs) - Learn, design or document codebase by putting breadcrumbs in source code. Live updates, multi-language support and more.

## Utilities

### Files

* [Papa Parse ![GitHub Repo Stars](https://img.shields.io/github/stars/mholt/PapaParse) ![GitHub last commit](https://img.shields.io/github/last-commit/mholt/PapaParse)](https://github.com/mholt/PapaParse) - Fast and powerful CSV (delimited text) parser that gracefully handles large files and malformed input
* [jBinary ![GitHub Repo Stars](https://img.shields.io/github/stars/jDataView/jBinary) ![GitHub last commit](https://img.shields.io/github/last-commit/jDataView/jBinary)](https://github.com/jDataView/jBinary) - High-level API for working with binary data.
* [diff2html ![GitHub Repo Stars](https://img.shields.io/github/stars/rtfpessoa/diff2html) ![GitHub last commit](https://img.shields.io/github/last-commit/rtfpessoa/diff2html)](https://github.com/rtfpessoa/diff2html) - Pretty diff to html javascript library (diff2html)
* [jsPDF ![GitHub Repo Stars](https://img.shields.io/github/stars/parallax/jsPDF) ![GitHub last commit](https://img.shields.io/github/last-commit/parallax/jsPDF)](https://github.com/parallax/jsPDF) - Client-side JavaScript PDF generation for everyone.
* [PDF.js ![GitHub Repo Stars](https://img.shields.io/github/stars/mozilla/pdf.js) ![GitHub last commit](https://img.shields.io/github/last-commit/mozilla/pdf.js)](https://github.com/mozilla/pdf.js) - PDF Reader in JavaScript
* [File Viewer ![GitHub Repo Stars](https://img.shields.io/github/stars/flyfish-dev/file-viewer) ![GitHub last commit](https://img.shields.io/github/last-commit/flyfish-dev/file-viewer)](https://github.com/flyfish-dev/file-viewer) - Preview 275+ file formats in the browser: Office, PDF, OFD, CAD, 3D, archives. Pure frontend, no server conversion. Vue / React / Svelte / Web Components.

### Functional Programming

* [underscore ![GitHub Repo Stars](https://img.shields.io/github/stars/jashkenas/underscore) ![GitHub last commit](https://img.shields.io/github/last-commit/jashkenas/underscore)](https://github.com/jashkenas/underscore) - JavaScript's utility _ belt
* [lodash ![GitHub Repo Stars](https://img.shields.io/github/stars/lodash/lodash) ![GitHub last commit](https://img.shields.io/github/last-commit/lodash/lodash)](https://github.com/lodash/lodash) - A modern JavaScript utility library delivering modularity, performance, & extras.
* [Sugar ![GitHub Repo Stars](https://img.shields.io/github/stars/andrewplummer/Sugar) ![GitHub last commit](https://img.shields.io/github/last-commit/andrewplummer/Sugar)](https://github.com/andrewplummer/Sugar) - A Javascript library for working with native objects.
* [lazy.js ![GitHub Repo Stars](https://img.shields.io/github/stars/dtao/lazy.js) ![GitHub last commit](https://img.shields.io/github/last-commit/dtao/lazy.js)](https://github.com/dtao/lazy.js) - Like Underscore, but lazier
* [ramda ![GitHub Repo Stars](https://img.shields.io/github/stars/ramda/ramda) ![GitHub last commit](https://img.shields.io/github/last-commit/ramda/ramda)](https://github.com/ramda/ramda) - Practical functional Javascript
* [mout ![GitHub Repo Stars](https://img.shields.io/github/stars/mout/mout) ![GitHub last commit](https://img.shields.io/github/last-commit/mout/mout)](https://github.com/mout/mout) - Modular JavaScript Utilities
* [preludejs ![GitHub Repo Stars](https://img.shields.io/github/stars/alanrsoares/prelude-js) ![GitHub last commit](https://img.shields.io/github/last-commit/alanrsoares/prelude-js)](https://github.com/alanrsoares/prelude-js) - functional/point-free utils for JavaScript
* [rambda ![GitHub Repo Stars](https://img.shields.io/github/stars/selfrefactor/rambda) ![GitHub last commit](https://img.shields.io/github/last-commit/selfrefactor/rambda)](https://github.com/selfrefactor/rambda) - Typescript focused FP library similar to Remeda and Ramda
* [fxts ![GitHub Repo Stars](https://img.shields.io/github/stars/marpple/FxTS) ![GitHub last commit](https://img.shields.io/github/last-commit/marpple/FxTS)](https://github.com/marpple/FxTS) - A functional programming library for TypeScript/JavaScript
* [wild-wild-path ![GitHub Repo Stars](https://img.shields.io/github/stars/ehmicky/wild-wild-path) ![GitHub last commit](https://img.shields.io/github/last-commit/ehmicky/wild-wild-path)](https://github.com/ehmicky/wild-wild-path) - Object property paths with wildcards and regexps
* [sweet-monads ![GitHub Repo Stars](https://img.shields.io/github/stars/JSMonk/sweet-monads) ![GitHub last commit](https://img.shields.io/github/last-commit/JSMonk/sweet-monads)](https://github.com/JSMonk/sweet-monads) - The library which provides useful monads, interfaces, and lazy iterators.

### Reactive Programming

* [RxJS ![GitHub Repo Stars](https://img.shields.io/github/stars/ReactiveX/rxjs) ![GitHub last commit](https://img.shields.io/github/last-commit/ReactiveX/rxjs)](https://github.com/ReactiveX/rxjs) - A reactive programming library for JavaScript
* [Bacon ![GitHub Repo Stars](https://img.shields.io/github/stars/baconjs/bacon.js) ![GitHub last commit](https://img.shields.io/github/last-commit/baconjs/bacon.js)](https://github.com/baconjs/bacon.js) - Functional reactive programming library for TypeScript and JavaScript
* [Highland ![GitHub Repo Stars](https://img.shields.io/github/stars/caolan/highland) ![GitHub last commit](https://img.shields.io/github/last-commit/caolan/highland)](https://github.com/caolan/highland) - High-level streams library for Node.js and the browser
* [Most.js ![GitHub Repo Stars](https://img.shields.io/github/stars/cujojs/most) ![GitHub last commit](https://img.shields.io/github/last-commit/cujojs/most)](https://github.com/cujojs/most) - Ultra-high performance reactive programming
* [MobX ![GitHub Repo Stars](https://img.shields.io/github/stars/mobxjs/mobx) ![GitHub last commit](https://img.shields.io/github/last-commit/mobxjs/mobx)](https://github.com/mobxjs/mobx) - Simple, scalable state management.
* [Cycle.js ![GitHub Repo Stars](https://img.shields.io/github/stars/cyclejs/cyclejs) ![GitHub last commit](https://img.shields.io/github/last-commit/cyclejs/cyclejs)](https://github.com/cyclejs/cyclejs) - A functional and reactive JavaScript framework for predictable code
* [Helux ![GitHub Repo Stars](https://img.shields.io/github/stars/heluxjs/helux) ![GitHub last commit](https://img.shields.io/github/last-commit/heluxjs/helux)](https://github.com/heluxjs/helux) - A reactive atomic state engine for React(including React 18) and all React like, carrying dependency collection feature, supporting fine-grained updates.
* [stunk ![GitHub Repo Stars](https://img.shields.io/github/stars/I-am-abdulazeez/stunk) ![GitHub last commit](https://img.shields.io/github/last-commit/I-am-abdulazeez/stunk)](https://github.com/I-am-abdulazeez/stunk) - A framework-agnostic state management library that keeps your app’s state clean and simple. It uses a fine-grained state model, breaking state into independent, manageable chunks.

### Data Structure

* [immutable-js ![GitHub Repo Stars](https://img.shields.io/github/stars/immutable-js/immutable-js) ![GitHub last commit](https://img.shields.io/github/last-commit/immutable-js/immutable-js)](https://github.com/immutable-js/immutable-js) - Immutable persistent data collections for Javascript which increase efficiency and simplicity.
* [mori ![GitHub Repo Stars](https://img.shields.io/github/stars/swannodette/mori) ![GitHub last commit](https://img.shields.io/github/last-commit/swannodette/mori)](https://github.com/swannodette/mori) - ClojureScript's persistent data structures and supporting API from the comfort of vanilla JavaScript
* [buckets ![GitHub Repo Stars](https://img.shields.io/github/stars/mauriciosantos/Buckets-JS) ![GitHub last commit](https://img.shields.io/github/last-commit/mauriciosantos/Buckets-JS)](https://github.com/mauriciosantos/Buckets-JS) - A complete, fully tested and documented data structure library written in pure JavaScript.
* [hashmap ![GitHub Repo Stars](https://img.shields.io/github/stars/flesler/hashmap) ![GitHub last commit](https://img.shields.io/github/last-commit/flesler/hashmap)](https://github.com/flesler/hashmap) - HashMap JavaScript class for Node.js and the browser. The keys can be anything and won't be stringified
* [ngraph.graph ![GitHub Repo Stars](https://img.shields.io/github/stars/anvaka/ngraph.graph) ![GitHub last commit](https://img.shields.io/github/last-commit/anvaka/ngraph.graph)](https://github.com/anvaka/ngraph.graph) - Graph data structure in JavaScript

### Date

* [moment ![GitHub Repo Stars](https://img.shields.io/github/stars/moment/moment) ![GitHub last commit](https://img.shields.io/github/last-commit/moment/moment)](https://github.com/moment/moment) - Parse, validate, manipulate, and display dates in javascript.
* [moment-timezone ![GitHub Repo Stars](https://img.shields.io/github/stars/moment/moment-timezone) ![GitHub last commit](https://img.shields.io/github/last-commit/moment/moment-timezone)](https://github.com/moment/moment-timezone) - Timezone support for moment.js
* [jquery-timeago ![GitHub Repo Stars](https://img.shields.io/github/stars/rmm5t/jquery-timeago) ![GitHub last commit](https://img.shields.io/github/last-commit/rmm5t/jquery-timeago)](https://github.com/rmm5t/jquery-timeago) - The original jQuery plugin that makes it easy to support automatically updating fuzzy timestamps (e.g. "4 minutes ago").
* [date ![GitHub Repo Stars](https://img.shields.io/github/stars/matthewmueller/date) ![GitHub last commit](https://img.shields.io/github/last-commit/matthewmueller/date)](https://github.com/matthewmueller/date) - Date() for humans
* [ms.js ![GitHub Repo Stars](https://img.shields.io/github/stars/vercel/ms) ![GitHub last commit](https://img.shields.io/github/last-commit/vercel/ms)](https://github.com/vercel/ms) - Tiny millisecond conversion utility
* [timeago.js ![GitHub Repo Stars](https://img.shields.io/github/stars/hustcc/timeago.js) ![GitHub last commit](https://img.shields.io/github/last-commit/hustcc/timeago.js)](https://github.com/hustcc/timeago.js) - A tiny(2.0 kb) library used to format date with `*** time ago` statement.
* [fecha ![GitHub Repo Stars](https://img.shields.io/github/stars/taylorhakes/fecha) ![GitHub last commit](https://img.shields.io/github/last-commit/taylorhakes/fecha)](https://github.com/taylorhakes/fecha) - Lightweight and simple JS date formatting and parsing
* [date-fns ![GitHub Repo Stars](https://img.shields.io/github/stars/date-fns/date-fns) ![GitHub last commit](https://img.shields.io/github/last-commit/date-fns/date-fns)](https://github.com/date-fns/date-fns) - Modern JavaScript date utility library
* [dayjs ![GitHub Repo Stars](https://img.shields.io/github/stars/iamkun/dayjs) ![GitHub last commit](https://img.shields.io/github/last-commit/iamkun/dayjs)](https://github.com/iamkun/dayjs) - 2kB immutable date-time library alternative to Moment.js with the same modern API
* [luxon ![GitHub Repo Stars](https://img.shields.io/github/stars/moment/luxon) ![GitHub last commit](https://img.shields.io/github/last-commit/moment/luxon)](https://github.com/moment/luxon) - A library for working with dates and times in JS
* [tempo ![GitHub Repo Stars](https://img.shields.io/github/stars/formkit/tempo) ![GitHub last commit](https://img.shields.io/github/last-commit/formkit/tempo)](https://github.com/formkit/tempo) - Parse, format, manipulate, and internationalize dates and times in JavaScript and TypeScript.

### String

* [voca ![GitHub Repo Stars](https://img.shields.io/github/stars/panzerdp/voca) ![GitHub last commit](https://img.shields.io/github/last-commit/panzerdp/voca)](https://github.com/panzerdp/voca) - The ultimate JavaScript string library
* [underscore.string ![GitHub Repo Stars](https://img.shields.io/github/stars/esamattis/underscore.string) ![GitHub last commit](https://img.shields.io/github/last-commit/esamattis/underscore.string)](https://github.com/esamattis/underscore.string) - String manipulation helpers for javascript
* [string.js ![GitHub Repo Stars](https://img.shields.io/github/stars/jprichardson/string.js) ![GitHub last commit](https://img.shields.io/github/last-commit/jprichardson/string.js)](https://github.com/jprichardson/string.js) **📦 Archived** - Extra JavaScript string methods.
* [he ![GitHub Repo Stars](https://img.shields.io/github/stars/mathiasbynens/he) ![GitHub last commit](https://img.shields.io/github/last-commit/mathiasbynens/he)](https://github.com/mathiasbynens/he) - A robust HTML entity encoder/decoder written in JavaScript.
* [multiline ![GitHub Repo Stars](https://img.shields.io/github/stars/sindresorhus/multiline) ![GitHub last commit](https://img.shields.io/github/last-commit/sindresorhus/multiline)](https://github.com/sindresorhus/multiline) **📦 Archived** - Multiline strings in JavaScript
* [query-string ![GitHub Repo Stars](https://img.shields.io/github/stars/sindresorhus/query-string) ![GitHub last commit](https://img.shields.io/github/last-commit/sindresorhus/query-string)](https://github.com/sindresorhus/query-string) - Parse and stringify URL query strings
* [URI.js ![GitHub Repo Stars](https://img.shields.io/github/stars/medialize/URI.js) ![GitHub last commit](https://img.shields.io/github/last-commit/medialize/URI.js)](https://github.com/medialize/URI.js) - Javascript URL mutation library
* [jsurl ![GitHub Repo Stars](https://img.shields.io/github/stars/Mikhus/domurl) ![GitHub last commit](https://img.shields.io/github/last-commit/Mikhus/domurl)](https://github.com/Mikhus/domurl) - Lightweight URL manipulation with JavaScript
* [sprintf.js ![GitHub Repo Stars](https://img.shields.io/github/stars/alexei/sprintf.js) ![GitHub last commit](https://img.shields.io/github/last-commit/alexei/sprintf.js)](https://github.com/alexei/sprintf.js) - A complete open source JavaScript sprintf implementation
* [url-pattern ![GitHub Repo Stars](https://img.shields.io/github/stars/snd/url-pattern) ![GitHub last commit](https://img.shields.io/github/last-commit/snd/url-pattern)](https://github.com/snd/url-pattern) - easier than regex string matching patterns for urls and other strings. turn strings into data or data into strings.
* [plexis ![GitHub Repo Stars](https://img.shields.io/github/stars/plexis-js/plexis) ![GitHub last commit](https://img.shields.io/github/last-commit/plexis-js/plexis)](https://github.com/plexis-js/plexis) - Lo-fi, powerful, community-driven string manipulation library.
* [url-state-machine ![GitHub Repo Stars](https://img.shields.io/github/stars/anonrig/url-js) ![GitHub last commit](https://img.shields.io/github/last-commit/anonrig/url-js)](https://github.com/anonrig/url-js) - Super fast spec-compliant URL state machine for Node.js

### Number

* [Numeral-js ![GitHub Repo Stars](https://img.shields.io/github/stars/adamwdraper/Numeral-js) ![GitHub last commit](https://img.shields.io/github/last-commit/adamwdraper/Numeral-js)](https://github.com/adamwdraper/Numeral-js) - A javascript library for formatting and manipulating numbers.
* [chance.js ![GitHub Repo Stars](https://img.shields.io/github/stars/chancejs/chancejs) ![GitHub last commit](https://img.shields.io/github/last-commit/chancejs/chancejs)](https://github.com/chancejs/chancejs) - Random generator helper for JavaScript
* [odometer ![GitHub Repo Stars](https://img.shields.io/github/stars/HubSpot/odometer) ![GitHub last commit](https://img.shields.io/github/last-commit/HubSpot/odometer)](https://github.com/HubSpot/odometer) **📦 Archived** - Smoothly transitions numbers with ease.
* [Fraction.js ![GitHub Repo Stars](https://img.shields.io/github/stars/rawify/Fraction.js) ![GitHub last commit](https://img.shields.io/github/last-commit/rawify/Fraction.js)](https://github.com/rawify/Fraction.js) - The RAW rational numbers library written in JavaScript
* [Complex.js ![GitHub Repo Stars](https://img.shields.io/github/stars/rawify/Complex.js) ![GitHub last commit](https://img.shields.io/github/last-commit/rawify/Complex.js)](https://github.com/rawify/Complex.js) - A complex numbers library written in JavaScript
* [Polynomial.js ![GitHub Repo Stars](https://img.shields.io/github/stars/rawify/Polynomial.js) ![GitHub last commit](https://img.shields.io/github/last-commit/rawify/Polynomial.js)](https://github.com/rawify/Polynomial.js) - The RAW JavaScript library to work with polynomials
* [Quaternion.js ![GitHub Repo Stars](https://img.shields.io/github/stars/rawify/Quaternion.js) ![GitHub last commit](https://img.shields.io/github/last-commit/rawify/Quaternion.js)](https://github.com/rawify/Quaternion.js) - The RAW JavaScript Quaternion library

### Storage

* [store.js ![GitHub Repo Stars](https://img.shields.io/github/stars/marcuswestin/store.js) ![GitHub last commit](https://img.shields.io/github/last-commit/marcuswestin/store.js)](https://github.com/marcuswestin/store.js) - Cross-browser storage for all use cases, used across the web.
* [localForage ![GitHub Repo Stars](https://img.shields.io/github/stars/localForage/localForage) ![GitHub last commit](https://img.shields.io/github/last-commit/localForage/localForage)](https://github.com/localForage/localForage) - Offline storage, improved. Wraps IndexedDB, WebSQL, or localStorage using a simple but powerful API.
* [jStorage ![GitHub Repo Stars](https://img.shields.io/github/stars/andris9/jStorage) ![GitHub last commit](https://img.shields.io/github/last-commit/andris9/jStorage)](https://github.com/andris9/jStorage) - A simple key/value database to store data on browser side
* [cross-storage ![GitHub Repo Stars](https://img.shields.io/github/stars/zendesk/cross-storage) ![GitHub last commit](https://img.shields.io/github/last-commit/zendesk/cross-storage)](https://github.com/zendesk/cross-storage) - Cross domain local storage, with permissions
* [basket.js ![GitHub Repo Stars](https://img.shields.io/github/stars/addyosmani/basket.js) ![GitHub last commit](https://img.shields.io/github/last-commit/addyosmani/basket.js)](https://github.com/addyosmani/basket.js) - A script and resource loader for caching & loading files with localStorage
* [basil.js ![GitHub Repo Stars](https://img.shields.io/github/stars/Wisembly/basil.js) ![GitHub last commit](https://img.shields.io/github/last-commit/Wisembly/basil.js)](https://github.com/Wisembly/basil.js) - The missing Javascript smart persistent layer
* [js-cookie ![GitHub Repo Stars](https://img.shields.io/github/stars/js-cookie/js-cookie) ![GitHub last commit](https://img.shields.io/github/last-commit/js-cookie/js-cookie)](https://github.com/js-cookie/js-cookie) - A simple, lightweight JavaScript API for handling cookies, client-side.
* [Cookies ![GitHub Repo Stars](https://img.shields.io/github/stars/ScottHamper/Cookies) ![GitHub last commit](https://img.shields.io/github/last-commit/ScottHamper/Cookies)](https://github.com/ScottHamper/Cookies) - JavaScript Client-Side Cookie Manipulation Library
* [DB.js ![GitHub Repo Stars](https://img.shields.io/github/stars/aaronpowell/db.js) ![GitHub last commit](https://img.shields.io/github/last-commit/aaronpowell/db.js)](https://github.com/aaronpowell/db.js) - A wrapper for IndexedDB to make it easier to work against
* [lawnchair.js ![GitHub Repo Stars](https://img.shields.io/github/stars/brianleroux/lawnchair) ![GitHub last commit](https://img.shields.io/github/last-commit/brianleroux/lawnchair)](https://github.com/brianleroux/lawnchair) - A lightweight clientside JSON document store,
* [sql.js ![GitHub Repo Stars](https://img.shields.io/github/stars/sql-js/sql.js) ![GitHub last commit](https://img.shields.io/github/last-commit/sql-js/sql.js)](https://github.com/sql-js/sql.js) - A javascript library to run SQLite on the web.
* [pouchdb ![GitHub Repo Stars](https://img.shields.io/github/stars/apache/pouchdb) ![GitHub last commit](https://img.shields.io/github/last-commit/apache/pouchdb)](https://github.com/apache/pouchdb) - A pocket-sized database.
* [crumbsjs ![GitHub Repo Stars](https://img.shields.io/github/stars/nirtz89/crumbsjs) ![GitHub last commit](https://img.shields.io/github/last-commit/nirtz89/crumbsjs)](https://github.com/nirtz89/crumbsjs) - A lightweight vanilla ES6 cookies and local storage JavaScript library
* [awesome-web-storage ![GitHub Repo Stars](https://img.shields.io/github/stars/softvar/awesome-web-storage) ![GitHub last commit](https://img.shields.io/github/last-commit/softvar/awesome-web-storage)](https://github.com/softvar/awesome-web-storage) - Everything you need to know about Client-side Storage.
* [datavore ![GitHub Repo Stars](https://img.shields.io/github/stars/StanfordHCI/datavore) ![GitHub last commit](https://img.shields.io/github/last-commit/StanfordHCI/datavore)](https://github.com/StanfordHCI/datavore) - A small, fast, in-browser database engine written in JavaScript.
* [Hoodie ![GitHub Repo Stars](https://img.shields.io/github/stars/hoodiehq/hoodie) ![GitHub last commit](https://img.shields.io/github/last-commit/hoodiehq/hoodie)](https://github.com/hoodiehq/hoodie) - The Offline First JavaScript Backend
* [NeDB ![GitHub Repo Stars](https://img.shields.io/github/stars/louischatriot/nedb) ![GitHub last commit](https://img.shields.io/github/last-commit/louischatriot/nedb)](https://github.com/louischatriot/nedb) - The JavaScript Database, for Node.js, nw.js, electron and the browser
* [Lovefield ![GitHub Repo Stars](https://img.shields.io/github/stars/google/lovefield) ![GitHub last commit](https://img.shields.io/github/last-commit/google/lovefield)](https://github.com/google/lovefield) **📦 Archived** - A relational database for web apps. Written in JavaScript, works cross-browser. Provides SQL-like APIs that are fast, safe, and easy to use.
* [Dexie.js ![GitHub Repo Stars](https://img.shields.io/github/stars/dexie/Dexie.js) ![GitHub last commit](https://img.shields.io/github/last-commit/dexie/Dexie.js)](https://github.com/dexie/Dexie.js) - A Minimalistic Wrapper for IndexedDB
* [Stokado ![GitHub Repo Stars](https://img.shields.io/github/stars/KID-joker/stokado) ![GitHub last commit](https://img.shields.io/github/last-commit/KID-joker/stokado)](https://github.com/KID-joker/stokado) - Feature-rich proxy wrapper for browser storage with serialization, reactivity, expiration, and one-time values. Works with localStorage, sessionStorage, and async storages like localForage.
* [PostgreSQL Browser ![GitHub Repo Stars](https://img.shields.io/github/stars/datawan-labs/pg) ![GitHub last commit](https://img.shields.io/github/last-commit/datawan-labs/pg)](https://github.com/datawan-labs/pg) - In Browser PostgreSQL Playground, no server, just client and pglite (postgresql wasm)

### Color

* [randomColor ![GitHub Repo Stars](https://img.shields.io/github/stars/davidmerfield/randomColor) ![GitHub last commit](https://img.shields.io/github/last-commit/davidmerfield/randomColor)](https://github.com/davidmerfield/randomColor) - A tiny script for generating attractive colors
* [chroma.js ![GitHub Repo Stars](https://img.shields.io/github/stars/gka/chroma.js) ![GitHub last commit](https://img.shields.io/github/last-commit/gka/chroma.js)](https://github.com/gka/chroma.js) - JavaScript library for all kinds of color manipulations
* [color ![GitHub Repo Stars](https://img.shields.io/github/stars/Qix-/color) ![GitHub last commit](https://img.shields.io/github/last-commit/Qix-/color)](https://github.com/Qix-/color) - Javascript color conversion and manipulation library
* [colors ![GitHub Repo Stars](https://img.shields.io/github/stars/mrmrs/colors) ![GitHub last commit](https://img.shields.io/github/last-commit/mrmrs/colors)](https://github.com/mrmrs/colors) - Smarter defaults for colors on the web.
* [PleaseJS ![GitHub Repo Stars](https://img.shields.io/github/stars/Fooidge/PleaseJS) ![GitHub last commit](https://img.shields.io/github/last-commit/Fooidge/PleaseJS)](https://github.com/Fooidge/PleaseJS) - JavaScript Library for creating random pleasing colors and color schemes
* [TinyColor ![GitHub Repo Stars](https://img.shields.io/github/stars/bgrins/TinyColor) ![GitHub last commit](https://img.shields.io/github/last-commit/bgrins/TinyColor)](https://github.com/bgrins/TinyColor) - Fast, small color manipulation and conversion for JavaScript
* [Vibrant.js ![GitHub Repo Stars](https://img.shields.io/github/stars/jariz/vibrant.js) ![GitHub last commit](https://img.shields.io/github/last-commit/jariz/vibrant.js)](https://github.com/jariz/vibrant.js) **📦 Archived** - Extract prominent colors from an image. JS port of Android's Palette.
* [color-space ![GitHub Repo Stars](https://img.shields.io/github/stars/colorjs/color-space) ![GitHub last commit](https://img.shields.io/github/last-commit/colorjs/color-space)](https://github.com/colorjs/color-space) - Open collection of color spaces

### i18n And l10n

*Localization (l10n) and internationalization (i18n) JavaScript libraries.*

* [i18next ![GitHub Repo Stars](https://img.shields.io/github/stars/i18next/i18next) ![GitHub last commit](https://img.shields.io/github/last-commit/i18next/i18next)](https://github.com/i18next/i18next) - i18next: learn once - translate everywhere
* [polyglot ![GitHub Repo Stars](https://img.shields.io/github/stars/airbnb/polyglot.js) ![GitHub last commit](https://img.shields.io/github/last-commit/airbnb/polyglot.js)](https://github.com/airbnb/polyglot.js) - Give your JavaScript the ability to speak many languages.
* [babelfish ![GitHub Repo Stars](https://img.shields.io/github/stars/nodeca/babelfish) ![GitHub last commit](https://img.shields.io/github/last-commit/nodeca/babelfish)](https://github.com/nodeca/babelfish) - human friendly i18n for javascript (node.js + browser)
* [ttag ![GitHub Repo Stars](https://img.shields.io/github/stars/ttag-org/ttag) ![GitHub last commit](https://img.shields.io/github/last-commit/ttag-org/ttag)](https://github.com/ttag-org/ttag) - simple approach for javascript localization
* [attranslate ![GitHub Repo Stars](https://img.shields.io/github/stars/fkirc/attranslate) ![GitHub last commit](https://img.shields.io/github/last-commit/fkirc/attranslate)](https://github.com/fkirc/attranslate) - A CLI to assist Coding Agents in doing translations

### Control Flow

* [async ![GitHub Repo Stars](https://img.shields.io/github/stars/caolan/async) ![GitHub last commit](https://img.shields.io/github/last-commit/caolan/async)](https://github.com/caolan/async) - Async utilities for node and the browser
* [q ![GitHub Repo Stars](https://img.shields.io/github/stars/kriskowal/q) ![GitHub last commit](https://img.shields.io/github/last-commit/kriskowal/q)](https://github.com/kriskowal/q) **📦 Archived** - A promise library for JavaScript
* [step ![GitHub Repo Stars](https://img.shields.io/github/stars/creationix/step) ![GitHub last commit](https://img.shields.io/github/last-commit/creationix/step)](https://github.com/creationix/step) - An async control-flow library that makes stepping through logic easy.
* [contra ![GitHub Repo Stars](https://img.shields.io/github/stars/bevacqua/contra) ![GitHub last commit](https://img.shields.io/github/last-commit/bevacqua/contra)](https://github.com/bevacqua/contra) - Asynchronous flow control with a functional taste to it
* [Bluebird ![GitHub Repo Stars](https://img.shields.io/github/stars/petkaantonov/bluebird) ![GitHub last commit](https://img.shields.io/github/last-commit/petkaantonov/bluebird)](https://github.com/petkaantonov/bluebird) - A full featured promise library with unmatched performance.
* [when ![GitHub Repo Stars](https://img.shields.io/github/stars/cujojs/when) ![GitHub last commit](https://img.shields.io/github/last-commit/cujojs/when)](https://github.com/cujojs/when) - A solid, fast Promises/A+ and when() implementation, plus other async goodies.

### Security

* [DOMPurify ![GitHub Repo Stars](https://img.shields.io/github/stars/cure53/DOMPurify) ![GitHub last commit](https://img.shields.io/github/last-commit/cure53/DOMPurify)](https://github.com/cure53/DOMPurify) - A DOM-only, super-fast, uber-tolerant XSS sanitizer for HTML, MathML and SVG. DOMPurify works with a secure default, but offers a lot of configurability and hooks. Demo:
* [js-xss ![GitHub Repo Stars](https://img.shields.io/github/stars/leizongmin/js-xss) ![GitHub last commit](https://img.shields.io/github/last-commit/leizongmin/js-xss)](https://github.com/leizongmin/js-xss) - Sanitize untrusted HTML (to prevent XSS) with a configuration specified by a Whitelist
* [xss-filters ![GitHub Repo Stars](https://img.shields.io/github/stars/YahooArchive/xss-filters) ![GitHub last commit](https://img.shields.io/github/last-commit/YahooArchive/xss-filters)](https://github.com/YahooArchive/xss-filters) **📦 Archived** - Secure XSS Filters.
* [sanitize-html ![GitHub Repo Stars](https://img.shields.io/github/stars/apostrophecms/sanitize-html) ![GitHub last commit](https://img.shields.io/github/last-commit/apostrophecms/sanitize-html)](https://github.com/apostrophecms/sanitize-html) **📦 Archived** - Clean up user-submitted HTML, preserving whitelisted elements and whitelisted attributes on a per-element basis. Built on htmlparser2 for speed and tolerance
* [pompelmi ![GitHub Repo Stars](https://img.shields.io/github/stars/pompelmi/pompelmi) ![GitHub last commit](https://img.shields.io/github/last-commit/pompelmi/pompelmi)](https://github.com/pompelmi/pompelmi) - ClamAV antivirus scanning for Node.js — scan file uploads with a single  function call. Zero dependencies. Typed Symbol verdicts. Local or Docker/clamd.

### Log

* [log ![GitHub Repo Stars](https://img.shields.io/github/stars/adamschwartz/log) ![GitHub last commit](https://img.shields.io/github/last-commit/adamschwartz/log)](https://github.com/adamschwartz/log) - Console.log with style.
* [Conzole ![GitHub Repo Stars](https://img.shields.io/github/stars/Oaxoa/Conzole) ![GitHub last commit](https://img.shields.io/github/last-commit/Oaxoa/Conzole)](https://github.com/Oaxoa/Conzole) - Oaxoa.github.io
* [console.log-wrapper ![GitHub Repo Stars](https://img.shields.io/github/stars/patik/console.log-wrapper) ![GitHub last commit](https://img.shields.io/github/last-commit/patik/console.log-wrapper)](https://github.com/patik/console.log-wrapper) - Clear console logging for every browser
* [loglevel ![GitHub Repo Stars](https://img.shields.io/github/stars/pimterry/loglevel) ![GitHub last commit](https://img.shields.io/github/last-commit/pimterry/loglevel)](https://github.com/pimterry/loglevel) - Minimal lightweight logging for JavaScript, adding reliable log level methods to wrap any available console.log methods
* [minilog ![GitHub Repo Stars](https://img.shields.io/github/stars/mixu/minilog) ![GitHub last commit](https://img.shields.io/github/last-commit/mixu/minilog)](https://github.com/mixu/minilog) - Lightweight client & server-side logging with Stream-API backends
* [storyboard ![GitHub Repo Stars](https://img.shields.io/github/stars/guigrpa/storyboard) ![GitHub last commit](https://img.shields.io/github/last-commit/guigrpa/storyboard)](https://github.com/guigrpa/storyboard) - End-to-end, hierarchical, real-time, colorful logs and stories
* [LogTape ![GitHub Repo Stars](https://img.shields.io/github/stars/dahlia/logtape) ![GitHub last commit](https://img.shields.io/github/last-commit/dahlia/logtape)](https://github.com/dahlia/logtape) - Unobtrusive logging library with zero dependencies for Deno, Node.js, Bun, browsers, and edge functions

### RegExp

* [RegExr ![GitHub Repo Stars](https://img.shields.io/github/stars/gskinner/regexr) ![GitHub last commit](https://img.shields.io/github/last-commit/gskinner/regexr)](https://github.com/gskinner/regexr) - A HTML/JS based tool for creating, testing, and learning about Regular Expressions.
* [Regulex ![GitHub Repo Stars](https://img.shields.io/github/stars/CJex/regulex) ![GitHub last commit](https://img.shields.io/github/last-commit/CJex/regulex)](https://github.com/CJex/regulex) - Regular Expression Excited!
* [Regex-Vis ![GitHub Repo Stars](https://img.shields.io/github/stars/Bowen7/regex-vis) ![GitHub last commit](https://img.shields.io/github/last-commit/Bowen7/regex-vis)](https://github.com/Bowen7/regex-vis) - Regex visualizer & editor

### Browser Detection

* [bowser ![GitHub Repo Stars](https://img.shields.io/github/stars/bowser-js/bowser) ![GitHub last commit](https://img.shields.io/github/last-commit/bowser-js/bowser)](https://github.com/bowser-js/bowser) - a browser detector

### Operating System

* [os.js ![GitHub Repo Stars](https://img.shields.io/github/stars/os-js/OS.js) ![GitHub last commit](https://img.shields.io/github/last-commit/os-js/OS.js)](https://github.com/os-js/OS.js) - JavaScript Web Desktop Platform

### Web Worker

* [partytown ![GitHub Repo Stars](https://img.shields.io/github/stars/QwikDev/partytown) ![GitHub last commit](https://img.shields.io/github/last-commit/QwikDev/partytown)](https://github.com/QwikDev/partytown) - Relocate resource intensive third-party scripts off of the main thread and into a web worker.
* [comlink ![GitHub Repo Stars](https://img.shields.io/github/stars/GoogleChromeLabs/comlink) ![GitHub last commit](https://img.shields.io/github/last-commit/GoogleChromeLabs/comlink)](https://github.com/GoogleChromeLabs/comlink) - Comlink makes WebWorkers enjoyable.
* [greenlet ![GitHub Repo Stars](https://img.shields.io/github/stars/developit/greenlet) ![GitHub last commit](https://img.shields.io/github/last-commit/developit/greenlet)](https://github.com/developit/greenlet) - Move an async function into its own thread.
* [workerize ![GitHub Repo Stars](https://img.shields.io/github/stars/developit/workerize) ![GitHub last commit](https://img.shields.io/github/last-commit/developit/workerize)](https://github.com/developit/workerize) - Run a module in a Web Worker.
* [worker-dom ![GitHub Repo Stars](https://img.shields.io/github/stars/ampproject/worker-dom) ![GitHub last commit](https://img.shields.io/github/last-commit/ampproject/worker-dom)](https://github.com/ampproject/worker-dom) - The same DOM API and Frameworks you know, but in a Web Worker.
* [threads.js ![GitHub Repo Stars](https://img.shields.io/github/stars/andywer/threads.js) ![GitHub last commit](https://img.shields.io/github/last-commit/andywer/threads.js)](https://github.com/andywer/threads.js) - Make web workers & worker threads as simple as a function call.
* [workly ![GitHub Repo Stars](https://img.shields.io/github/stars/pshihn/workly) ![GitHub last commit](https://img.shields.io/github/last-commit/pshihn/workly)](https://github.com/pshihn/workly) - A really simple way to move a function or class to a web worker.
* [stockroom ![GitHub Repo Stars](https://img.shields.io/github/stars/developit/stockroom) ![GitHub last commit](https://img.shields.io/github/last-commit/developit/stockroom)](https://github.com/developit/stockroom) - Offload your store management to a worker easily.
* [workerpool ![GitHub Repo Stars](https://img.shields.io/github/stars/josdejong/workerpool) ![GitHub last commit](https://img.shields.io/github/last-commit/josdejong/workerpool)](https://github.com/josdejong/workerpool) - Offload tasks to a pool of workers on node.js and in the browser
* [clooney ![GitHub Repo Stars](https://img.shields.io/github/stars/GoogleChromeLabs/clooney) ![GitHub last commit](https://img.shields.io/github/last-commit/GoogleChromeLabs/clooney)](https://github.com/GoogleChromeLabs/clooney) - An actor library for the web. Use workers without thinking about workers.

## Networking and Data

### API

* [axios ![GitHub Repo Stars](https://img.shields.io/github/stars/axios/axios) ![GitHub last commit](https://img.shields.io/github/last-commit/axios/axios)](https://github.com/axios/axios) - Promise based HTTP client for the browser and node.js
* [bottleneck ![GitHub Repo Stars](https://img.shields.io/github/stars/SGrondin/bottleneck) ![GitHub last commit](https://img.shields.io/github/last-commit/SGrondin/bottleneck)](https://github.com/SGrondin/bottleneck) - Job scheduler and rate limiter, supports Clustering
* [oauth-signature-js ![GitHub Repo Stars](https://img.shields.io/github/stars/bettiolo/oauth-signature-js) ![GitHub last commit](https://img.shields.io/github/last-commit/bettiolo/oauth-signature-js)](https://github.com/bettiolo/oauth-signature-js) - JavaScript OAuth 1.0a signature generator (RFC 5849) for node and the browser
* [amygdala ![GitHub Repo Stars](https://img.shields.io/github/stars/lincolnloop/amygdala) ![GitHub last commit](https://img.shields.io/github/last-commit/lincolnloop/amygdala)](https://github.com/lincolnloop/amygdala) **📦 Archived** - RESTful HTTP client for JavaScript powered web applications
* [jquery.rest ![GitHub Repo Stars](https://img.shields.io/github/stars/jpillora/jquery.rest) ![GitHub last commit](https://img.shields.io/github/last-commit/jpillora/jquery.rest)](https://github.com/jpillora/jquery.rest) - A jQuery plugin for easy consumption of RESTful APIs
* [wretch ![GitHub Repo Stars](https://img.shields.io/github/stars/elbywan/wretch) ![GitHub last commit](https://img.shields.io/github/last-commit/elbywan/wretch)](https://github.com/elbywan/wretch) - A tiny wrapper built around fetch with an intuitive syntax.
* [Optic ![GitHub Repo Stars](https://img.shields.io/github/stars/opticdev/optic) ![GitHub last commit](https://img.shields.io/github/last-commit/opticdev/optic)](https://github.com/opticdev/optic) **📦 Archived** - OpenAPI linting, diffing and testing. Optic helps prevent breaking changes, publish accurate documentation and improve the design of your APIs.
* [SWR ![GitHub Repo Stars](https://img.shields.io/github/stars/vercel/swr) ![GitHub last commit](https://img.shields.io/github/last-commit/vercel/swr)](https://github.com/vercel/swr) - React Hooks for Data Fetching
* [React Query ![GitHub Repo Stars](https://img.shields.io/github/stars/TanStack/query) ![GitHub last commit](https://img.shields.io/github/last-commit/TanStack/query)](https://github.com/TanStack/query) - Powerful asynchronous state management, server-state utilities and data fetching for the web. TS/JS, React Query, Solid Query, Svelte Query and Vue Query.
* [SWRV ![GitHub Repo Stars](https://img.shields.io/github/stars/Kong/swrv) ![GitHub last commit](https://img.shields.io/github/last-commit/Kong/swrv)](https://github.com/Kong/swrv) - Stale-while-revalidate data fetching for Vue
* [Vue Query ![GitHub Repo Stars](https://img.shields.io/github/stars/DamianOsipiuk/vue-query) ![GitHub last commit](https://img.shields.io/github/last-commit/DamianOsipiuk/vue-query)](https://github.com/DamianOsipiuk/vue-query) - Hooks for fetching, caching and updating asynchronous data in Vue
* [HyperFetch ![GitHub Repo Stars](https://img.shields.io/github/stars/BetterTyped/hyper-fetch) ![GitHub last commit](https://img.shields.io/github/last-commit/BetterTyped/hyper-fetch)](https://github.com/BetterTyped/hyper-fetch) - Fetching and realtime data exchange framework.

### SDK

* [javascript-sdk-design ![GitHub Repo Stars](https://img.shields.io/github/stars/hueitan/javascript-sdk-design) ![GitHub last commit](https://img.shields.io/github/last-commit/hueitan/javascript-sdk-design)](https://github.com/hueitan/javascript-sdk-design) - JavaScript SDK Design Guide extracted from work and personal experience.
* [Spotify SDK ![GitHub Repo Stars](https://img.shields.io/github/stars/loverajoel/spotify-sdk) ![GitHub last commit](https://img.shields.io/github/last-commit/loverajoel/spotify-sdk)](https://github.com/loverajoel/spotify-sdk) - Entity and Collection oriented.
* [OpenAI SDK ![GitHub Repo Stars](https://img.shields.io/github/stars/openai/openai-node) ![GitHub last commit](https://img.shields.io/github/last-commit/openai/openai-node)](https://github.com/openai/openai-node) **💰 Paid** - Official JavaScript / TypeScript library for the OpenAI API.
* [Stripe Node.js SDK ![GitHub Repo Stars](https://img.shields.io/github/stars/stripe/stripe-node) ![GitHub last commit](https://img.shields.io/github/last-commit/stripe/stripe-node)](https://github.com/stripe/stripe-node) **💰 Paid** - Node.js library for the Stripe API.
* [Social SDK ![GitHub Repo Stars](https://img.shields.io/github/stars/opencoredev/social-sdk) ![GitHub last commit](https://img.shields.io/github/last-commit/opencoredev/social-sdk)](https://github.com/opencoredev/social-sdk) - Typed TypeScript SDK for direct and managed social platform integrations, with capability checks, explicit outcomes, and deterministic testing.

### Full Text Search

* [lunr ![GitHub Repo Stars](https://img.shields.io/github/stars/olivernn/lunr.js) ![GitHub last commit](https://img.shields.io/github/last-commit/olivernn/lunr.js)](https://github.com/olivernn/lunr.js) - A bit like Solr, but much smaller and not as bright
* [flexsearch ![GitHub Repo Stars](https://img.shields.io/github/stars/nextapps-de/flexsearch) ![GitHub last commit](https://img.shields.io/github/last-commit/nextapps-de/flexsearch)](https://github.com/nextapps-de/flexsearch) - Next-generation full-text search library for Browser and Node.js.
* [Elasticlunr ![GitHub Repo Stars](https://img.shields.io/github/stars/weixsong/elasticlunr.js) ![GitHub last commit](https://img.shields.io/github/last-commit/weixsong/elasticlunr.js)](https://github.com/weixsong/elasticlunr.js) - Based on lunr.js, but more flexible and customized.

### ORM

* [Prisma ![GitHub Repo Stars](https://img.shields.io/github/stars/prisma/orm) ![GitHub last commit](https://img.shields.io/github/last-commit/prisma/orm)](https://github.com/prisma/orm) - Write your application in TypeScript with human-readable queries instead of SQL.
* [Sequelize ![GitHub Repo Stars](https://img.shields.io/github/stars/sequelize/sequelize) ![GitHub last commit](https://img.shields.io/github/last-commit/sequelize/sequelize)](https://github.com/sequelize/sequelize) - Feature-rich ORM for modern Node.js and TypeScript, it supports PostgreSQL (with JSON and JSONB support), MySQL, MariaDB, SQLite, MS SQL Server, Snowflake, Oracle DB, DB2 and DB2 for IBM i.
* [Mongoose ![GitHub Repo Stars](https://img.shields.io/github/stars/Automattic/mongoose) ![GitHub last commit](https://img.shields.io/github/last-commit/Automattic/mongoose)](https://github.com/Automattic/mongoose) - MongoDB object modeling designed to work in an asynchronous environment.
* [TypeORM ![GitHub Repo Stars](https://img.shields.io/github/stars/typeorm/typeorm) ![GitHub last commit](https://img.shields.io/github/last-commit/typeorm/typeorm)](https://github.com/typeorm/typeorm) - TypeScript & JavaScript ORM for Node.js — supports PostgreSQL, MySQL, MariaDB, SQLite, SQL Server, Oracle, and more.
* [Drizzle ORM ![GitHub Repo Stars](https://img.shields.io/github/stars/drizzle-team/drizzle-orm) ![GitHub last commit](https://img.shields.io/github/last-commit/drizzle-team/drizzle-orm)](https://github.com/drizzle-team/drizzle-orm) - Headless ORM for NodeJS, TypeScript and JavaScript.
* [Kysely ![GitHub Repo Stars](https://img.shields.io/github/stars/kysely-org/kysely) ![GitHub last commit](https://img.shields.io/github/last-commit/kysely-org/kysely)](https://github.com/kysely-org/kysely) - A type-safe TypeScript SQL query builder.
* [Knex ![GitHub Repo Stars](https://img.shields.io/github/stars/knex/knex) ![GitHub last commit](https://img.shields.io/github/last-commit/knex/knex)](https://github.com/knex/knex) - A query builder for PostgreSQL, MySQL, CockroachDB, SQL Server, SQLite3 and Oracle, designed to be flexible, portable, and fun to use.
* [MikroORM ![GitHub Repo Stars](https://img.shields.io/github/stars/mikro-orm/mikro-orm) ![GitHub last commit](https://img.shields.io/github/last-commit/mikro-orm/mikro-orm)](https://github.com/mikro-orm/mikro-orm) - TypeScript ORM for Node.js based on Data Mapper, Unit of Work and Identity Map patterns. Supports MongoDB, MySQL, MariaDB, MS SQL Server, PostgreSQL and SQLite/libSQL databases.
* [Objection.js ![GitHub Repo Stars](https://img.shields.io/github/stars/Vincit/objection.js) ![GitHub last commit](https://img.shields.io/github/last-commit/Vincit/objection.js)](https://github.com/Vincit/objection.js) - An SQL-friendly ORM for Node.js.
* [Reylo ![GitHub Repo Stars](https://img.shields.io/github/stars/reylosql/reylo) ![GitHub last commit](https://img.shields.io/github/last-commit/reylosql/reylo)](https://github.com/reylosql/reylo) - Import .sql files into TypeScript with full type inference and zero codegen.

### WebSockets

* [Socket.io ![GitHub Repo Stars](https://img.shields.io/github/stars/socketio/socket.io) ![GitHub last commit](https://img.shields.io/github/last-commit/socketio/socket.io)](https://github.com/socketio/socket.io) - Bidirectional and low-latency communication for every platform.
* [ws ![GitHub Repo Stars](https://img.shields.io/github/stars/websockets/ws) ![GitHub last commit](https://img.shields.io/github/last-commit/websockets/ws)](https://github.com/websockets/ws) - Simple to use, blazing fast and thoroughly tested WebSocket client and server for Node.js.

## Machine Learning and AI

### Machine Learning

* [ConvNetJS ![GitHub Repo Stars](https://img.shields.io/github/stars/karpathy/convnetjs) ![GitHub last commit](https://img.shields.io/github/last-commit/karpathy/convnetjs)](https://github.com/karpathy/convnetjs) - Deep Learning in Javascript. Train Convolutional Neural Networks (or ordinary ones) in your browser.
* [DN2A ![GitHub Repo Stars](https://img.shields.io/github/stars/antoniodeluca/dn2a) ![GitHub last commit](https://img.shields.io/github/last-commit/antoniodeluca/dn2a)](https://github.com/antoniodeluca/dn2a) - Dynamic Neural Networks Architect
* [Brain.js ![GitHub Repo Stars](https://img.shields.io/github/stars/harthur/brain) ![GitHub last commit](https://img.shields.io/github/last-commit/harthur/brain)](https://github.com/harthur/brain) **📦 Archived** - Simple feed-forward neural network in JavaScript
* [Mind.js ![GitHub Repo Stars](https://img.shields.io/github/stars/stevenmiller888/mind) ![GitHub last commit](https://img.shields.io/github/last-commit/stevenmiller888/mind)](https://github.com/stevenmiller888/mind) - A neural network library built in JavaScript
* [Synaptic.js ![GitHub Repo Stars](https://img.shields.io/github/stars/cazala/synaptic) ![GitHub last commit](https://img.shields.io/github/last-commit/cazala/synaptic)](https://github.com/cazala/synaptic) - architecture-free neural network library for node.js and the browser
* [TensorFlow.js ![GitHub Repo Stars](https://img.shields.io/github/stars/tensorflow/tfjs) ![GitHub last commit](https://img.shields.io/github/last-commit/tensorflow/tfjs)](https://github.com/tensorflow/tfjs) - A WebGL accelerated JavaScript library for training and deploying ML models.
* [ml5.js ![GitHub Repo Stars](https://img.shields.io/github/stars/ml5js/ml5-library) ![GitHub last commit](https://img.shields.io/github/last-commit/ml5js/ml5-library)](https://github.com/ml5js/ml5-library) - Friendly machine learning for the web!
* [m2cgen ![GitHub Repo Stars](https://img.shields.io/github/stars/BayesWitnesses/m2cgen) ![GitHub last commit](https://img.shields.io/github/last-commit/BayesWitnesses/m2cgen)](https://github.com/BayesWitnesses/m2cgen) - Transform ML models into a native code (Java, C, Python, Go, JavaScript, Visual Basic, C#, R, PowerShell, PHP, Dart, Haskell, Ruby, F#, Rust) with zero dependencies
* [JS-PyTorch ![GitHub Repo Stars](https://img.shields.io/github/stars/eduardoleao052/js-pytorch) ![GitHub last commit](https://img.shields.io/github/last-commit/eduardoleao052/js-pytorch)](https://github.com/eduardoleao052/js-pytorch) - A JavaScript library like PyTorch, with GPU acceleration.

### Vision Detection

* [tracking.js ![GitHub Repo Stars](https://img.shields.io/github/stars/eduardolundgren/tracking.js) ![GitHub last commit](https://img.shields.io/github/last-commit/eduardolundgren/tracking.js)](https://github.com/eduardolundgren/tracking.js) - A modern approach for Computer Vision on the web
* [ocrad.js ![GitHub Repo Stars](https://img.shields.io/github/stars/antimatter15/ocrad.js) ![GitHub last commit](https://img.shields.io/github/last-commit/antimatter15/ocrad.js)](https://github.com/antimatter15/ocrad.js) - OCR in Javascript via Emscripten

### Generative AI

* [KaibanJS ![GitHub Repo Stars](https://img.shields.io/github/stars/kaiban-ai/KaibanJS) ![GitHub last commit](https://img.shields.io/github/last-commit/kaiban-ai/KaibanJS)](https://github.com/kaiban-ai/KaibanJS) - A JavaScript-native framework for building and managing multi-agent systems  with a Kanban-inspired approach.
* [liter-llm ![GitHub Repo Stars](https://img.shields.io/github/stars/xberg-io/liter-llm) ![GitHub last commit](https://img.shields.io/github/last-commit/xberg-io/liter-llm)](https://github.com/xberg-io/liter-llm) - One API for every LLM: 170+ providers through one client, with a Rust core and native bindings for every major language.

## UI and Media

### Editors

* [ace ![GitHub Repo Stars](https://img.shields.io/github/stars/ajaxorg/ace) ![GitHub last commit](https://img.shields.io/github/last-commit/ajaxorg/ace)](https://github.com/ajaxorg/ace) - Ajax.org Cloud9 Editor.
* [CodeMirror 5 ![GitHub Repo Stars](https://img.shields.io/github/stars/codemirror/codemirror5) ![GitHub last commit](https://img.shields.io/github/last-commit/codemirror/codemirror5)](https://github.com/codemirror/codemirror5) **📦 Archived** - In-browser code editor (version 5, legacy).
* [esprima ![GitHub Repo Stars](https://img.shields.io/github/stars/ariya/esprima) ![GitHub last commit](https://img.shields.io/github/last-commit/ariya/esprima)](https://github.com/ariya/esprima) - ECMAScript parsing infrastructure for multipurpose analysis.
* [quill ![GitHub Repo Stars](https://img.shields.io/github/stars/slab/quill) ![GitHub last commit](https://img.shields.io/github/last-commit/slab/quill)](https://github.com/slab/quill) - A modern WYSIWYG editor built for compatibility and extensibility.
* [medium-editor ![GitHub Repo Stars](https://img.shields.io/github/stars/yabwe/medium-editor) ![GitHub last commit](https://img.shields.io/github/last-commit/yabwe/medium-editor)](https://github.com/yabwe/medium-editor) - Medium.com WYSIWYG editor clone. Uses contenteditable API to implement a rich text solution.
* [pen ![GitHub Repo Stars](https://img.shields.io/github/stars/sofish/pen) ![GitHub last commit](https://img.shields.io/github/last-commit/sofish/pen)](https://github.com/sofish/pen) - enjoy live editing (+markdown).
* [jquery-notebook ![GitHub Repo Stars](https://img.shields.io/github/stars/raphaelcruzeiro/jquery-notebook) ![GitHub last commit](https://img.shields.io/github/last-commit/raphaelcruzeiro/jquery-notebook)](https://github.com/raphaelcruzeiro/jquery-notebook) - A modern, simple and elegant WYSIWYG rich text editor.
* [bootstrap-wysiwyg ![GitHub Repo Stars](https://img.shields.io/github/stars/mindmup/bootstrap-wysiwyg) ![GitHub last commit](https://img.shields.io/github/last-commit/mindmup/bootstrap-wysiwyg)](https://github.com/mindmup/bootstrap-wysiwyg) **📦 Archived** - Tiny bootstrap-compatible WISWYG rich text editor.
* [CKEditor 4 ![GitHub Repo Stars](https://img.shields.io/github/stars/ckeditor/ckeditor4-releases) ![GitHub last commit](https://img.shields.io/github/last-commit/ckeditor/ckeditor4-releases)](https://github.com/ckeditor/ckeditor4-releases) **💰 Paid** - Official distribution releases of CKEditor 4.
* [editor ![GitHub Repo Stars](https://img.shields.io/github/stars/lepture/editor) ![GitHub last commit](https://img.shields.io/github/last-commit/lepture/editor)](https://github.com/lepture/editor) - A markdown editor.
* [EpicEditor ![GitHub Repo Stars](https://img.shields.io/github/stars/OscarGodson/EpicEditor) ![GitHub last commit](https://img.shields.io/github/last-commit/OscarGodson/EpicEditor)](https://github.com/OscarGodson/EpicEditor) - An embeddable JavaScript Markdown editor with split fullscreen editing, live previewing, automatic draft saving, offline support, and more.
* [jsoneditor ![GitHub Repo Stars](https://img.shields.io/github/stars/josdejong/jsoneditor) ![GitHub last commit](https://img.shields.io/github/last-commit/josdejong/jsoneditor)](https://github.com/josdejong/jsoneditor) - A web-based tool to view, edit, format, and validate JSON.
* [vim.js ![GitHub Repo Stars](https://img.shields.io/github/stars/coolwanglu/vim.js) ![GitHub last commit](https://img.shields.io/github/last-commit/coolwanglu/vim.js)](https://github.com/coolwanglu/vim.js) **📦 Archived** - JavaScript port of Vim.
* [Squire ![GitHub Repo Stars](https://img.shields.io/github/stars/fastmail/Squire) ![GitHub last commit](https://img.shields.io/github/last-commit/fastmail/Squire)](https://github.com/fastmail/Squire) - The rich text editor for arbitrary HTML.
* [TinyMCE ![GitHub Repo Stars](https://img.shields.io/github/stars/tinymce/tinymce) ![GitHub last commit](https://img.shields.io/github/last-commit/tinymce/tinymce)](https://github.com/tinymce/tinymce) **💰 Paid** - The world's #1 JavaScript library for rich text editing. Available for React, Vue and Angular.
* [trix ![GitHub Repo Stars](https://img.shields.io/github/stars/basecamp/trix) ![GitHub last commit](https://img.shields.io/github/last-commit/basecamp/trix)](https://github.com/basecamp/trix) - A rich text editor for everyday writing.
* [Trumbowyg ![GitHub Repo Stars](https://img.shields.io/github/stars/Alex-D/Trumbowyg) ![GitHub last commit](https://img.shields.io/github/last-commit/Alex-D/Trumbowyg)](https://github.com/Alex-D/Trumbowyg) - A lightweight and amazing WYSIWYG JavaScript editor under 10kB.
* [Draft.js ![GitHub Repo Stars](https://img.shields.io/github/stars/facebookarchive/draft-js) ![GitHub last commit](https://img.shields.io/github/last-commit/facebookarchive/draft-js)](https://github.com/facebookarchive/draft-js) **📦 Archived** - A React framework for building text editors.
* [bootstrap-wysihtml5 ![GitHub Repo Stars](https://img.shields.io/github/stars/jhollingworth/bootstrap-wysihtml5) ![GitHub last commit](https://img.shields.io/github/last-commit/jhollingworth/bootstrap-wysihtml5)](https://github.com/jhollingworth/bootstrap-wysihtml5) - Simple, beautiful wysiwyg editor.
* [wysihtml5 ![GitHub Repo Stars](https://img.shields.io/github/stars/tiff/wysihtml5) ![GitHub last commit](https://img.shields.io/github/last-commit/tiff/wysihtml5)](https://github.com/tiff/wysihtml5) **📦 Archived** - Open source rich text editor based on HTML5 and the progressive-enhancement approach. Uses a sophisticated security concept and aims to generate fully valid HTML5 markup by preventing unmaintainable tag soups and inline styles.
* [raptor-editor ![GitHub Repo Stars](https://img.shields.io/github/stars/PANmedia/raptor-editor) ![GitHub last commit](https://img.shields.io/github/last-commit/PANmedia/raptor-editor)](https://github.com/PANmedia/raptor-editor) - An HTML5 WYSIWYG content editor!
* [popline ![GitHub Repo Stars](https://img.shields.io/github/stars/kenshin54/popline) ![GitHub last commit](https://img.shields.io/github/last-commit/kenshin54/popline)](https://github.com/kenshin54/popline) - An HTML5 Rich-Text-Editor Toolbar.
* [Summernote ![GitHub Repo Stars](https://img.shields.io/github/stars/summernote/summernote) ![GitHub last commit](https://img.shields.io/github/last-commit/summernote/summernote)](https://github.com/summernote/summernote) - Super Simple WYSIWYG Editor.
* [Everright-formEditor ![GitHub Repo Stars](https://img.shields.io/github/stars/Liberty-liu/Everright-formEditor) ![GitHub last commit](https://img.shields.io/github/last-commit/Liberty-liu/Everright-formEditor)](https://github.com/Liberty-liu/Everright-formEditor) - Powerful lowcode|vue form editor,generator,designer,builder library. It provides an easy way to create custom forms.

### Code Highlighting

* [Highlight.js ![GitHub Repo Stars](https://img.shields.io/github/stars/highlightjs/highlight.js) ![GitHub last commit](https://img.shields.io/github/last-commit/highlightjs/highlight.js)](https://github.com/highlightjs/highlight.js) - JavaScript syntax highlighter with language auto-detection and zero dependencies.
* [PrismJS ![GitHub Repo Stars](https://img.shields.io/github/stars/PrismJS/prism) ![GitHub last commit](https://img.shields.io/github/last-commit/PrismJS/prism)](https://github.com/PrismJS/prism) - Lightweight, robust, elegant syntax highlighting.
* [shiki ![GitHub Repo Stars](https://img.shields.io/github/stars/shikijs/shiki) ![GitHub last commit](https://img.shields.io/github/last-commit/shikijs/shiki)](https://github.com/shikijs/shiki) - A beautiful yet powerful syntax highlighter
* [speed-highlight ![GitHub Repo Stars](https://img.shields.io/github/stars/speed-highlight/core) ![GitHub last commit](https://img.shields.io/github/last-commit/speed-highlight/core)](https://github.com/speed-highlight/core) - A tiny, fast, simple syntax highlighter for the web and the terminal in JavaScript

### Loading Status

* [Mprogress.js ![GitHub Repo Stars](https://img.shields.io/github/stars/lightningtgc/MProgress.js) ![GitHub last commit](https://img.shields.io/github/last-commit/lightningtgc/MProgress.js)](https://github.com/lightningtgc/MProgress.js) - Google Material Design Progress linear bar. By using CSS3 and vanilla JavaScript.
* [NProgress ![GitHub Repo Stars](https://img.shields.io/github/stars/rstacruz/nprogress) ![GitHub last commit](https://img.shields.io/github/last-commit/rstacruz/nprogress)](https://github.com/rstacruz/nprogress) - For slim progress bars like on YouTube, Medium, etc
* [Spin.js ![GitHub Repo Stars](https://img.shields.io/github/stars/fgnass/spin.js) ![GitHub last commit](https://img.shields.io/github/last-commit/fgnass/spin.js)](https://github.com/fgnass/spin.js) - A spinning activity indicator
* [progress.js ![GitHub Repo Stars](https://img.shields.io/github/stars/usablica/progress.js) ![GitHub last commit](https://img.shields.io/github/last-commit/usablica/progress.js)](https://github.com/usablica/progress.js) - A JavaScript and CSS3 library which help developers to create and manage progress bar for every objects on the page.
* [progressbar.js ![GitHub Repo Stars](https://img.shields.io/github/stars/kimmobrunfeldt/progressbar.js) ![GitHub last commit](https://img.shields.io/github/last-commit/kimmobrunfeldt/progressbar.js)](https://github.com/kimmobrunfeldt/progressbar.js) - Responsive and slick progress bars.
* [pace ![GitHub Repo Stars](https://img.shields.io/github/stars/CodeByZach/pace) ![GitHub last commit](https://img.shields.io/github/last-commit/CodeByZach/pace)](https://github.com/CodeByZach/pace) - Automatically add a progress bar to your site.
* [topbar ![GitHub Repo Stars](https://img.shields.io/github/stars/buunguyen/topbar) ![GitHub last commit](https://img.shields.io/github/last-commit/buunguyen/topbar)](https://github.com/buunguyen/topbar) - Tiny & beautiful site-wide progress indicator.
* [nanobar ![GitHub Repo Stars](https://img.shields.io/github/stars/jacoborus/nanobar) ![GitHub last commit](https://img.shields.io/github/last-commit/jacoborus/nanobar)](https://github.com/jacoborus/nanobar) - Very lightweight progress bars. No jQuery.
* [PageLoadingEffects ![GitHub Repo Stars](https://img.shields.io/github/stars/codrops/PageLoadingEffects) ![GitHub last commit](https://img.shields.io/github/last-commit/codrops/PageLoadingEffects)](https://github.com/codrops/PageLoadingEffects) - Modern ways of revealing new content using SVG animations.
* [SpinKit ![GitHub Repo Stars](https://img.shields.io/github/stars/tobiasahlin/SpinKit) ![GitHub last commit](https://img.shields.io/github/last-commit/tobiasahlin/SpinKit)](https://github.com/tobiasahlin/SpinKit) - A collection of loading indicators animated with CSS.
* [Ladda ![GitHub Repo Stars](https://img.shields.io/github/stars/hakimel/Ladda) ![GitHub last commit](https://img.shields.io/github/last-commit/hakimel/Ladda)](https://github.com/hakimel/Ladda) - Buttons with built-in loading indicators.
* [css-loaders ![GitHub Repo Stars](https://img.shields.io/github/stars/lukehaas/css-loaders) ![GitHub last commit](https://img.shields.io/github/last-commit/lukehaas/css-loaders)](https://github.com/lukehaas/css-loaders) - A collection of loading spinners animated with CSS.
* [svg-loaders-react ![GitHub Repo Stars](https://img.shields.io/github/stars/ajwann/svg-loaders-react) ![GitHub last commit](https://img.shields.io/github/last-commit/ajwann/svg-loaders-react)](https://github.com/ajwann/svg-loaders-react) - React adaptation of the SVG Loaders library by Sam Herbert

### Validation

* [Parsley.js ![GitHub Repo Stars](https://img.shields.io/github/stars/guillaumepotier/Parsley.js) ![GitHub last commit](https://img.shields.io/github/last-commit/guillaumepotier/Parsley.js)](https://github.com/guillaumepotier/Parsley.js) - Validate your forms, frontend, without writing a single line of javascript.
* [jquery-validation ![GitHub Repo Stars](https://img.shields.io/github/stars/jquery-validation/jquery-validation) ![GitHub last commit](https://img.shields.io/github/last-commit/jquery-validation/jquery-validation)](https://github.com/jquery-validation/jquery-validation) - jQuery Validation Plugin library sources
* [validator.js ![GitHub Repo Stars](https://img.shields.io/github/stars/validatorjs/validator.js) ![GitHub last commit](https://img.shields.io/github/last-commit/validatorjs/validator.js)](https://github.com/validatorjs/validator.js) - String validation.
* [validate.js ![GitHub Repo Stars](https://img.shields.io/github/stars/rickharrison/validate.js) ![GitHub last commit](https://img.shields.io/github/last-commit/rickharrison/validate.js)](https://github.com/rickharrison/validate.js) - Lightweight JavaScript form validation library inspired by CodeIgniter.
* [validatr ![GitHub Repo Stars](https://img.shields.io/github/stars/jaymorrow/validatr) ![GitHub last commit](https://img.shields.io/github/last-commit/jaymorrow/validatr)](https://github.com/jaymorrow/validatr) - Cross Browser HTML5 Form Validation.
* [is.js ![GitHub Repo Stars](https://img.shields.io/github/stars/arasatasaygin/is.js) ![GitHub last commit](https://img.shields.io/github/last-commit/arasatasaygin/is.js)](https://github.com/arasatasaygin/is.js) - Micro check library.
* [FieldVal ![GitHub Repo Stars](https://img.shields.io/github/stars/FieldVal/fieldval-js) ![GitHub last commit](https://img.shields.io/github/last-commit/FieldVal/fieldval-js)](https://github.com/FieldVal/fieldval-js) - Library allows you to easily validate data and provide readable and structured error reports.
* [Computed Types ![GitHub Repo Stars](https://img.shields.io/github/stars/neuledge/computed-types) ![GitHub last commit](https://img.shields.io/github/last-commit/neuledge/computed-types)](https://github.com/neuledge/computed-types) - Joi like validations for TypeScript
* [vest ![GitHub Repo Stars](https://img.shields.io/github/stars/ealush/vest) ![GitHub last commit](https://img.shields.io/github/last-commit/ealush/vest)](https://github.com/ealush/vest) - Declarative validations framework
* [Zod ![GitHub Repo Stars](https://img.shields.io/github/stars/colinhacks/zod) ![GitHub last commit](https://img.shields.io/github/last-commit/colinhacks/zod)](https://github.com/colinhacks/zod) - TypeScript-first schema validation with static type inference.
* [Yup ![GitHub Repo Stars](https://img.shields.io/github/stars/jquense/yup) ![GitHub last commit](https://img.shields.io/github/last-commit/jquense/yup)](https://github.com/jquense/yup) - Dead simple Object schema validation.
* [Hindley Milner Definitions ![GitHub Repo Stars](https://img.shields.io/github/stars/xodio/hm-def) ![GitHub last commit](https://img.shields.io/github/last-commit/xodio/hm-def)](https://github.com/xodio/hm-def) - Runtime type checking for JS with Hindley Milner signatures.

### Keyboard Wrappers

* [mousetrap ![GitHub Repo Stars](https://img.shields.io/github/stars/ccampbell/mousetrap) ![GitHub last commit](https://img.shields.io/github/last-commit/ccampbell/mousetrap)](https://github.com/ccampbell/mousetrap) - Simple library for handling keyboard shortcuts in Javascript.
* [keymaster ![GitHub Repo Stars](https://img.shields.io/github/stars/madrobby/keymaster) ![GitHub last commit](https://img.shields.io/github/last-commit/madrobby/keymaster)](https://github.com/madrobby/keymaster) - A simple micro-library for defining and  dispatching keyboard shortcuts. It has no dependencies.
* [Keypress ![GitHub Repo Stars](https://img.shields.io/github/stars/dmauro/Keypress) ![GitHub last commit](https://img.shields.io/github/last-commit/dmauro/Keypress)](https://github.com/dmauro/Keypress) - A keyboard input capturing utility in which any key can be a modifier key.
* [KeyboardJS ![GitHub Repo Stars](https://img.shields.io/github/stars/RobertWHurst/KeyboardJS) ![GitHub last commit](https://img.shields.io/github/last-commit/RobertWHurst/KeyboardJS)](https://github.com/RobertWHurst/KeyboardJS) - A JavaScript library for binding keyboard combos without the pain of key codes and key combo conflicts.
* [jquery.hotkeys ![GitHub Repo Stars](https://img.shields.io/github/stars/jeresig/jquery.hotkeys) ![GitHub last commit](https://img.shields.io/github/last-commit/jeresig/jquery.hotkeys)](https://github.com/jeresig/jquery.hotkeys) - jQuery Hotkeys lets you watch for keyboard events anywhere in your code supporting almost any key combination.
* [jwerty ![GitHub Repo Stars](https://img.shields.io/github/stars/keithamus/jwerty) ![GitHub last commit](https://img.shields.io/github/last-commit/keithamus/jwerty)](https://github.com/keithamus/jwerty) **📦 Archived** - Awesome handling of keyboard events.

### Gesture

* [hammer.js ![GitHub Repo Stars](https://img.shields.io/github/stars/hammerjs/hammer.js) ![GitHub last commit](https://img.shields.io/github/last-commit/hammerjs/hammer.js)](https://github.com/hammerjs/hammer.js) - A javascript library for multi-touch gestures.
* [touchemulator ![GitHub Repo Stars](https://img.shields.io/github/stars/hammerjs/touchemulator) ![GitHub last commit](https://img.shields.io/github/last-commit/hammerjs/touchemulator)](https://github.com/hammerjs/touchemulator) - Emulate touch input on your desktop.
* [Dragula ![GitHub Repo Stars](https://img.shields.io/github/stars/bevacqua/dragula) ![GitHub last commit](https://img.shields.io/github/last-commit/bevacqua/dragula)](https://github.com/bevacqua/dragula) - Drag and drop so simple it hurts.

### Voice Command

* [annyang ![GitHub Repo Stars](https://img.shields.io/github/stars/TalAter/annyang) ![GitHub last commit](https://img.shields.io/github/last-commit/TalAter/annyang)](https://github.com/TalAter/annyang) - Speech recognition for your site
* [voix.js ![GitHub Repo Stars](https://img.shields.io/github/stars/pazguille/voix) ![GitHub last commit](https://img.shields.io/github/last-commit/pazguille/voix)](https://github.com/pazguille/voix) - A JavaScript library to add voice commands to your sites, apps or games.

### Tours And Guides

* [intro.js ![GitHub Repo Stars](https://img.shields.io/github/stars/usablica/intro.js) ![GitHub last commit](https://img.shields.io/github/last-commit/usablica/intro.js)](https://github.com/usablica/intro.js) - Lightweight, user-friendly onboarding tour library.
* [shepherd ![GitHub Repo Stars](https://img.shields.io/github/stars/shipshapecode/shepherd) ![GitHub last commit](https://img.shields.io/github/last-commit/shipshapecode/shepherd)](https://github.com/shipshapecode/shepherd) - Guide your users through a tour of your app.
* [bootstrap-tour ![GitHub Repo Stars](https://img.shields.io/github/stars/sorich87/bootstrap-tour) ![GitHub last commit](https://img.shields.io/github/last-commit/sorich87/bootstrap-tour)](https://github.com/sorich87/bootstrap-tour) - Quick and easy product tours with Twitter Bootstrap Popovers.
* [tourist ![GitHub Repo Stars](https://img.shields.io/github/stars/easelinc/tourist) ![GitHub last commit](https://img.shields.io/github/last-commit/easelinc/tourist)](https://github.com/easelinc/tourist) **📦 Archived** - Simple, flexible tours for your app.
* [hopscotch ![GitHub Repo Stars](https://img.shields.io/github/stars/LinkedInAttic/hopscotch) ![GitHub last commit](https://img.shields.io/github/last-commit/LinkedInAttic/hopscotch)](https://github.com/LinkedInAttic/hopscotch) **📦 Archived** - A framework to make it easy for developers to add product tours to their pages.
* [joyride ![GitHub Repo Stars](https://img.shields.io/github/stars/zurb/joyride) ![GitHub last commit](https://img.shields.io/github/last-commit/zurb/joyride)](https://github.com/zurb/joyride) - jQuery feature tour plugin.
* [focusable ![GitHub Repo Stars](https://img.shields.io/github/stars/zzarcon/focusable) ![GitHub last commit](https://img.shields.io/github/last-commit/zzarcon/focusable)](https://github.com/zzarcon/focusable) - Set a spotlight focus on DOM element adding a overlay layer to the rest of the page.
* [driver.js ![GitHub Repo Stars](https://img.shields.io/github/stars/nilbuild/driver.js) ![GitHub last commit](https://img.shields.io/github/last-commit/nilbuild/driver.js)](https://github.com/nilbuild/driver.js) - A lightweight, dependency-free JavaScript library for guiding user focus across the page.

### Notifications

* [iziToast ![GitHub Repo Stars](https://img.shields.io/github/stars/marcelodolza/iziToast) ![GitHub last commit](https://img.shields.io/github/last-commit/marcelodolza/iziToast)](https://github.com/marcelodolza/iziToast) - Elegant, responsive, flexible and lightweight notification plugin with no dependencies.
* [messenger ![GitHub Repo Stars](https://img.shields.io/github/stars/HubSpot/messenger) ![GitHub last commit](https://img.shields.io/github/last-commit/HubSpot/messenger)](https://github.com/HubSpot/messenger) - Growl-style alerts and messages for your app.
* [pnotify ![GitHub Repo Stars](https://img.shields.io/github/stars/sciactive/pnotify) ![GitHub last commit](https://img.shields.io/github/last-commit/sciactive/pnotify)](https://github.com/sciactive/pnotify) - Beautiful JavaScript notifications with Web Notifications support.
* [toastr ![GitHub Repo Stars](https://img.shields.io/github/stars/CodeSeven/toastr) ![GitHub last commit](https://img.shields.io/github/last-commit/CodeSeven/toastr)](https://github.com/CodeSeven/toastr) - Simple javascript toast notifications.
* [humane-js ![GitHub Repo Stars](https://img.shields.io/github/stars/wavded/humane-js) ![GitHub last commit](https://img.shields.io/github/last-commit/wavded/humane-js)](https://github.com/wavded/humane-js) - A simple, modern, browser notification system.
* [smoke.js ![GitHub Repo Stars](https://img.shields.io/github/stars/jyoungblood/smoke.js) ![GitHub last commit](https://img.shields.io/github/last-commit/jyoungblood/smoke.js)](https://github.com/jyoungblood/smoke.js) - framework-agnostic styled alert system for javascript.
* [notie ![GitHub Repo Stars](https://img.shields.io/github/stars/jaredreich/notie) ![GitHub last commit](https://img.shields.io/github/last-commit/jaredreich/notie)](https://github.com/jaredreich/notie) **📦 Archived** - a clean and simple notification, input, and selection suite for javascript, with no dependencies.
* [Novu ![GitHub Repo Stars](https://img.shields.io/github/stars/novuhq/novu) ![GitHub last commit](https://img.shields.io/github/last-commit/novuhq/novu)](https://github.com/novuhq/novu) **💰 Paid** - The open-source communication infrastructure for agents and products.
* [toastify-js ![GitHub Repo Stars](https://img.shields.io/github/stars/apvarun/toastify-js) ![GitHub last commit](https://img.shields.io/github/last-commit/apvarun/toastify-js)](https://github.com/apvarun/toastify-js) - Pure JavaScript library for better notification messages.

### Sliders

* [Swiper ![GitHub Repo Stars](https://img.shields.io/github/stars/nolimits4web/swiper) ![GitHub last commit](https://img.shields.io/github/last-commit/nolimits4web/swiper)](https://github.com/nolimits4web/swiper) - Most modern mobile touch slider with hardware accelerated transitions.
* [slick ![GitHub Repo Stars](https://img.shields.io/github/stars/kenwheeler/slick) ![GitHub last commit](https://img.shields.io/github/last-commit/kenwheeler/slick)](https://github.com/kenwheeler/slick) - the last carousel you'll ever need.
* [SlidesJS ![GitHub Repo Stars](https://img.shields.io/github/stars/nathansearles/slidesjs) ![GitHub last commit](https://img.shields.io/github/last-commit/nathansearles/slidesjs)](https://github.com/nathansearles/slidesjs) **📦 Archived** - SlidesJS is obsolete and no longer maintained.
* [FlexSlider ![GitHub Repo Stars](https://img.shields.io/github/stars/woocommerce/FlexSlider) ![GitHub last commit](https://img.shields.io/github/last-commit/woocommerce/FlexSlider)](https://github.com/woocommerce/FlexSlider) **📦 Archived** - An awesome, fully responsive jQuery slider plugin.
* [sly ![GitHub Repo Stars](https://img.shields.io/github/stars/darsain/sly) ![GitHub last commit](https://img.shields.io/github/last-commit/darsain/sly)](https://github.com/darsain/sly) - JavaScript library for one-directional scrolling with item based navigation support.
* [vegas ![GitHub Repo Stars](https://img.shields.io/github/stars/jaysalvat/vegas) ![GitHub last commit](https://img.shields.io/github/last-commit/jaysalvat/vegas)](https://github.com/jaysalvat/vegas) - A jQuery/Zepto plugin to add beautiful backgrounds and Slideshows to DOM elements.
* [Sequence ![GitHub Repo Stars](https://img.shields.io/github/stars/IanLunn/Sequence) ![GitHub last commit](https://img.shields.io/github/last-commit/IanLunn/Sequence)](https://github.com/IanLunn/Sequence) - The responsive CSS animation framework for creating unique sliders, presentations, banners, and other step-based applications.
* [reveal.js ![GitHub Repo Stars](https://img.shields.io/github/stars/hakimel/reveal.js) ![GitHub last commit](https://img.shields.io/github/last-commit/hakimel/reveal.js)](https://github.com/hakimel/reveal.js) - The HTML Presentation Framework.
* [impress.js ![GitHub Repo Stars](https://img.shields.io/github/stars/impress/impress.js) ![GitHub last commit](https://img.shields.io/github/last-commit/impress/impress.js)](https://github.com/impress/impress.js) - It's a presentation framework based on the power of CSS3 transforms and transitions in modern browsers and inspired by the idea behind prezi.com.
* [bespoke.js ![GitHub Repo Stars](https://img.shields.io/github/stars/bespokejs/bespoke) ![GitHub last commit](https://img.shields.io/github/last-commit/bespokejs/bespoke)](https://github.com/bespokejs/bespoke) - DIY Presentation Micro-Framework.
* [Strut ![GitHub Repo Stars](https://img.shields.io/github/stars/tantaman/strut) ![GitHub last commit](https://img.shields.io/github/last-commit/tantaman/strut)](https://github.com/tantaman/strut) - An Impress.js and Bespoke.js Presentation Editor.
* [PhotoSwipe ![GitHub Repo Stars](https://img.shields.io/github/stars/dimsemenov/PhotoSwipe) ![GitHub last commit](https://img.shields.io/github/last-commit/dimsemenov/PhotoSwipe)](https://github.com/dimsemenov/PhotoSwipe) - JavaScript image gallery for mobile and desktop, modular, framework independent.
* [basic-jquery-slider ![GitHub Repo Stars](https://img.shields.io/github/stars/jcobb/basic-jquery-slider) ![GitHub last commit](https://img.shields.io/github/last-commit/jcobb/basic-jquery-slider)](https://github.com/jcobb/basic-jquery-slider) - Simple to use, simple to theme, simple to customise.
* [slidr ![GitHub Repo Stars](https://img.shields.io/github/stars/bchanx/slidr) ![GitHub last commit](https://img.shields.io/github/last-commit/bchanx/slidr)](https://github.com/bchanx/slidr) - add some slide effects.
* [Flickity ![GitHub Repo Stars](https://img.shields.io/github/stars/metafizzy/flickity) ![GitHub last commit](https://img.shields.io/github/last-commit/metafizzy/flickity)](https://github.com/metafizzy/flickity) - Touch, responsive, flickable carousels.
* [Glide.js ![GitHub Repo Stars](https://img.shields.io/github/stars/glidejs/glide) ![GitHub last commit](https://img.shields.io/github/last-commit/glidejs/glide)](https://github.com/glidejs/glide) - A dependency-free JavaScript ES6 slider and carousel. It’s lightweight, flexible and fast. Designed to slide. No less, no more.
* [Embla Carousel ![GitHub Repo Stars](https://img.shields.io/github/stars/davidjerleke/embla-carousel) ![GitHub last commit](https://img.shields.io/github/last-commit/davidjerleke/embla-carousel)](https://github.com/davidjerleke/embla-carousel) - A lightweight carousel library with fluid motion and great swipe precision.

### Range Sliders

* [Ion.RangeSlider ![GitHub Repo Stars](https://img.shields.io/github/stars/IonDen/ion.rangeSlider) ![GitHub last commit](https://img.shields.io/github/last-commit/IonDen/ion.rangeSlider)](https://github.com/IonDen/ion.rangeSlider) - jQuery range slider plugin. Skinnable, touch-friendly, highly configurable. Works with jQuery 1.8 through 4.x.
* [jQRangeSlider ![GitHub Repo Stars](https://img.shields.io/github/stars/ghusse/jQRangeSlider) ![GitHub last commit](https://img.shields.io/github/last-commit/ghusse/jQRangeSlider)](https://github.com/ghusse/jQRangeSlider) **📦 Archived** - A jquery UI range selection slider that supports dates.
* [noUiSlider ![GitHub Repo Stars](https://img.shields.io/github/stars/leongersen/noUiSlider) ![GitHub last commit](https://img.shields.io/github/last-commit/leongersen/noUiSlider)](https://github.com/leongersen/noUiSlider) - A lightweight, ARIA-accessible JavaScript range slider with multi-touch and keyboard support. It is fully GPU animated: no reflows, so it is fast; even on older devices. It also fits wonderfully in responsive designs and has no dependencies.
* [rangeslider.js ![GitHub Repo Stars](https://img.shields.io/github/stars/andreruffert/rangeslider.js) ![GitHub last commit](https://img.shields.io/github/last-commit/andreruffert/rangeslider.js)](https://github.com/andreruffert/rangeslider.js) **📦 Archived** - HTML5 input range slider element.

### Form Widgets

* [SurveyJS ![GitHub Repo Stars](https://img.shields.io/github/stars/surveyjs/survey-library) ![GitHub last commit](https://img.shields.io/github/last-commit/surveyjs/survey-library)](https://github.com/surveyjs/survey-library) **💰 Paid** - Open-source JavaScript form library for React, Angular, Vue, and plain JavaScript. Render dynamic JSON-driven forms, multi-step form wizards, surveys, quizzes, and other data-entry tools.

#### Input

* [typeahead.js ![GitHub Repo Stars](https://img.shields.io/github/stars/twitter/typeahead.js) ![GitHub last commit](https://img.shields.io/github/last-commit/twitter/typeahead.js)](https://github.com/twitter/typeahead.js) - A fast and fully-featured autocomplete library.
* [tag-it ![GitHub Repo Stars](https://img.shields.io/github/stars/aehlke/tag-it) ![GitHub last commit](https://img.shields.io/github/last-commit/aehlke/tag-it)](https://github.com/aehlke/tag-it) - A jQuery UI plugin to handle multi-tag fields as well as tag suggestions/autocomplete.
* [At.js ![GitHub Repo Stars](https://img.shields.io/github/stars/ichord/At.js) ![GitHub last commit](https://img.shields.io/github/last-commit/ichord/At.js)](https://github.com/ichord/At.js) - Add Github like mentions autocomplete to your application.
* [Placeholders.js ![GitHub Repo Stars](https://img.shields.io/github/stars/jamesallardice/Placeholders.js) ![GitHub last commit](https://img.shields.io/github/last-commit/jamesallardice/Placeholders.js)](https://github.com/jamesallardice/Placeholders.js) - A JavaScript polyfill for the HTML5 placeholder attribute
* [fancyInput ![GitHub Repo Stars](https://img.shields.io/github/stars/yairEO/fancyInput) ![GitHub last commit](https://img.shields.io/github/last-commit/yairEO/fancyInput)](https://github.com/yairEO/fancyInput) **📦 Archived** - Makes typing in input fields fun with CSS3 effects.
* [jQuery-Tags-Input ![GitHub Repo Stars](https://img.shields.io/github/stars/xoxco/jQuery-Tags-Input) ![GitHub last commit](https://img.shields.io/github/last-commit/xoxco/jQuery-Tags-Input)](https://github.com/xoxco/jQuery-Tags-Input) **📦 Archived** - Magically convert a simple text input into a cool tag list with this jQuery plugin.
* [awesomplete ![GitHub Repo Stars](https://img.shields.io/github/stars/nudeui/awesomplete) ![GitHub last commit](https://img.shields.io/github/last-commit/nudeui/awesomplete)](https://github.com/nudeui/awesomplete) - Ultra lightweight, usable, beautiful autocomplete with zero dependencies.

#### Calendar

* [pickadate.js ![GitHub Repo Stars](https://img.shields.io/github/stars/amsul/pickadate.js) ![GitHub last commit](https://img.shields.io/github/last-commit/amsul/pickadate.js)](https://github.com/amsul/pickadate.js) - The mobile-friendly, responsive, and lightweight jQuery date & time input picker.
* [bootstrap-datepicker ![GitHub Repo Stars](https://img.shields.io/github/stars/uxsolutions/bootstrap-datepicker) ![GitHub last commit](https://img.shields.io/github/last-commit/uxsolutions/bootstrap-datepicker)](https://github.com/uxsolutions/bootstrap-datepicker) - A datepicker for twitter bootstrap.
* [Pikaday ![GitHub Repo Stars](https://img.shields.io/github/stars/Pikaday/Pikaday) ![GitHub last commit](https://img.shields.io/github/last-commit/Pikaday/Pikaday)](https://github.com/Pikaday/Pikaday) **📦 Archived** - A refreshing JavaScript Datepicker — lightweight, no dependencies, modular CSS.
* [FullCalendar ![GitHub Repo Stars](https://img.shields.io/github/stars/fullcalendar/fullcalendar) ![GitHub last commit](https://img.shields.io/github/last-commit/fullcalendar/fullcalendar)](https://github.com/fullcalendar/fullcalendar) **💰 Paid** - Full-sized drag & drop event calendar in JavaScript.
* [rome ![GitHub Repo Stars](https://img.shields.io/github/stars/bevacqua/rome) ![GitHub last commit](https://img.shields.io/github/last-commit/bevacqua/rome)](https://github.com/bevacqua/rome) - Customizable date (and time) picker. Opt-in UI, no jQuery!
* [Date Range Picker ![GitHub Repo Stars](https://img.shields.io/github/stars/dangrossman/daterangepicker) ![GitHub last commit](https://img.shields.io/github/last-commit/dangrossman/daterangepicker)](https://github.com/dangrossman/daterangepicker) - JavaScript Date Range, Date and Time Picker Component.
* [Duet Date Picker ![GitHub Repo Stars](https://img.shields.io/github/stars/duetds/date-picker) ![GitHub last commit](https://img.shields.io/github/last-commit/duetds/date-picker)](https://github.com/duetds/date-picker) **📦 Archived** - An open source version of Duet Design System’s accessible date picker.
* [tui.calendar ![GitHub Repo Stars](https://img.shields.io/github/stars/nhn/tui.calendar) ![GitHub last commit](https://img.shields.io/github/last-commit/nhn/tui.calendar)](https://github.com/nhn/tui.calendar) **📦 Archived** - A JavaScript calendar that has everything you need.
* [Schedule-X ![GitHub Repo Stars](https://img.shields.io/github/stars/schedule-x/schedule-x) ![GitHub last commit](https://img.shields.io/github/last-commit/schedule-x/schedule-x)](https://github.com/schedule-x/schedule-x) **💰 Paid** - JavaScript event calendar. Modern alternative to fullcalendar and react-big-calendar.

#### Select

* [selectize.js ![GitHub Repo Stars](https://img.shields.io/github/stars/selectize/selectize.js) ![GitHub last commit](https://img.shields.io/github/last-commit/selectize/selectize.js)](https://github.com/selectize/selectize.js) **📦 Archived** - The hybrid of a textbox and <select> box. It's jQuery based, and it has autocomplete and native-feeling keyboard navigation; useful for tagging, contact lists, etc.
* [select2 ![GitHub Repo Stars](https://img.shields.io/github/stars/select2/select2) ![GitHub last commit](https://img.shields.io/github/last-commit/select2/select2)](https://github.com/select2/select2) - A jQuery based replacement for select boxes. It supports searching, remote data sets, and infinite scrolling of results.

#### File Uploader

* [jQuery-File-Upload ![GitHub Repo Stars](https://img.shields.io/github/stars/blueimp/jQuery-File-Upload) ![GitHub last commit](https://img.shields.io/github/last-commit/blueimp/jQuery-File-Upload)](https://github.com/blueimp/jQuery-File-Upload) **📦 Archived** - File Upload widget with multiple file selection, drag&drop support, progress bar, validation and preview images, audio and video for jQuery.
* [dropzone ![GitHub Repo Stars](https://img.shields.io/github/stars/enyo/dropzone) ![GitHub last commit](https://img.shields.io/github/last-commit/enyo/dropzone)](https://github.com/enyo/dropzone) - An easy to use drag'n'drop library. It supports image previews and shows nice progress bars.
* [flow.js ![GitHub Repo Stars](https://img.shields.io/github/stars/flowjs/flow.js) ![GitHub last commit](https://img.shields.io/github/last-commit/flowjs/flow.js)](https://github.com/flowjs/flow.js) - A JavaScript library providing multiple simultaneous, stable, fault-tolerant and resumable/restartable file uploads via the HTML5 File API.
* [fine-uploader ![GitHub Repo Stars](https://img.shields.io/github/stars/FineUploader/fine-uploader) ![GitHub last commit](https://img.shields.io/github/last-commit/FineUploader/fine-uploader)](https://github.com/FineUploader/fine-uploader) **📦 Archived** - Multiple file upload plugin with image previews, drag and drop, progress bars.
* [FileAPI ![GitHub Repo Stars](https://img.shields.io/github/stars/mailru/FileAPI) ![GitHub last commit](https://img.shields.io/github/last-commit/mailru/FileAPI)](https://github.com/mailru/FileAPI) - A set of javascript tools for working with files. Multiupload, drag'n'drop and chunked file upload. Images: crop, resize and auto orientation by EXIF.
* [plupload ![GitHub Repo Stars](https://img.shields.io/github/stars/moxiecode/plupload) ![GitHub last commit](https://img.shields.io/github/last-commit/moxiecode/plupload)](https://github.com/moxiecode/plupload) - JavaScript API for building file uploaders. It supports multiple file selection, file filtering, chunked upload, client side image downsizing and when necessary can fallback to alternative runtimes, like Flash and Silverlight.
* [filepond ![GitHub Repo Stars](https://img.shields.io/github/stars/pqina/filepond) ![GitHub last commit](https://img.shields.io/github/last-commit/pqina/filepond)](https://github.com/pqina/filepond) - A flexible and fun JavaScript file upload library.

#### Other

* [form ![GitHub Repo Stars](https://img.shields.io/github/stars/jquery-form/form) ![GitHub last commit](https://img.shields.io/github/last-commit/jquery-form/form)](https://github.com/jquery-form/form) - jQuery Form Plugin.
* [Garlic.js ![GitHub Repo Stars](https://img.shields.io/github/stars/guillaumepotier/Garlic.js) ![GitHub last commit](https://img.shields.io/github/last-commit/guillaumepotier/Garlic.js)](https://github.com/guillaumepotier/Garlic.js) - Automatically persist your forms' text and select field values locally, until the form is submitted.
* [Countable ![GitHub Repo Stars](https://img.shields.io/github/stars/RadLikeWhoa/Countable) ![GitHub last commit](https://img.shields.io/github/last-commit/RadLikeWhoa/Countable)](https://github.com/RadLikeWhoa/Countable) - Add live paragraph-, word- and character-counting to an HTML element.
* [card ![GitHub Repo Stars](https://img.shields.io/github/stars/jessepollak/card) ![GitHub last commit](https://img.shields.io/github/last-commit/jessepollak/card)](https://github.com/jessepollak/card) - Make your credit card form better in one line of code.
* [stretchy ![GitHub Repo Stars](https://img.shields.io/github/stars/LeaVerou/stretchy) ![GitHub last commit](https://img.shields.io/github/last-commit/LeaVerou/stretchy)](https://github.com/LeaVerou/stretchy) - Form element autosizing, the way it should be.
* [analytics ![GitHub Repo Stars](https://img.shields.io/github/stars/DavidWells/analytics) ![GitHub last commit](https://img.shields.io/github/last-commit/DavidWells/analytics)](https://github.com/DavidWells/analytics) - Lightweight analytics abstraction layer for tracking page views, custom events, & identifying visitors.
* [dat.GUI ![GitHub Repo Stars](https://img.shields.io/github/stars/dataarts/dat.gui) ![GitHub last commit](https://img.shields.io/github/last-commit/dataarts/dat.gui)](https://github.com/dataarts/dat.gui) - Lightweight controller library for JavaScript.

### Tooltips

* [tipsy ![GitHub Repo Stars](https://img.shields.io/github/stars/jaz303/tipsy) ![GitHub last commit](https://img.shields.io/github/last-commit/jaz303/tipsy)](https://github.com/jaz303/tipsy) - Facebook-style tooltips plugin for jQuery.
* [opentip ![GitHub Repo Stars](https://img.shields.io/github/stars/enyo/opentip) ![GitHub last commit](https://img.shields.io/github/last-commit/enyo/opentip)](https://github.com/enyo/opentip) - An open source javascript tooltip based on the protoype framework.
* [qTip2 ![GitHub Repo Stars](https://img.shields.io/github/stars/qTip2/qTip2) ![GitHub last commit](https://img.shields.io/github/last-commit/qTip2/qTip2)](https://github.com/qTip2/qTip2) **📦 Archived** - Pretty powerful tooltips.
* [tooltipster ![GitHub Repo Stars](https://img.shields.io/github/stars/calebjacob/tooltipster) ![GitHub last commit](https://img.shields.io/github/last-commit/calebjacob/tooltipster)](https://github.com/calebjacob/tooltipster) - A jQuery tooltip plugin.
* [simptip ![GitHub Repo Stars](https://img.shields.io/github/stars/arashmanteghi/simptip) ![GitHub last commit](https://img.shields.io/github/last-commit/arashmanteghi/simptip)](https://github.com/arashmanteghi/simptip) - A simple CSS tooltip made with Sass.
* [toolbar ![GitHub Repo Stars](https://img.shields.io/github/stars/paulkinzett/toolbar) ![GitHub last commit](https://img.shields.io/github/last-commit/paulkinzett/toolbar)](https://github.com/paulkinzett/toolbar) - A tooltip style toolbar jQuery plugin.
* [hint.css ![GitHub Repo Stars](https://img.shields.io/github/stars/chinchang/hint.css) ![GitHub last commit](https://img.shields.io/github/last-commit/chinchang/hint.css)](https://github.com/chinchang/hint.css) - A CSS only tooltip library for your lovely websites.

### Modals and Popups

* [Magnific-Popup ![GitHub Repo Stars](https://img.shields.io/github/stars/dimsemenov/Magnific-Popup) ![GitHub last commit](https://img.shields.io/github/last-commit/dimsemenov/Magnific-Popup)](https://github.com/dimsemenov/Magnific-Popup) - Light and responsive lightbox script with focus on performance.
* [jquery-popbox ![GitHub Repo Stars](https://img.shields.io/github/stars/gristmill/jquery-popbox) ![GitHub last commit](https://img.shields.io/github/last-commit/gristmill/jquery-popbox)](https://github.com/gristmill/jquery-popbox) - jQuery PopBox UI Element.
* [jquery.avgrund.js ![GitHub Repo Stars](https://img.shields.io/github/stars/voronianski/jquery.avgrund.js) ![GitHub last commit](https://img.shields.io/github/last-commit/voronianski/jquery.avgrund.js)](https://github.com/voronianski/jquery.avgrund.js) - jQuery plugin with new modal concept for popups.
* [vex ![GitHub Repo Stars](https://img.shields.io/github/stars/HubSpot/vex) ![GitHub last commit](https://img.shields.io/github/last-commit/HubSpot/vex)](https://github.com/HubSpot/vex) - A modern dialog library which is highly configurable and easy to style.
* [bootstrap-modal ![GitHub Repo Stars](https://img.shields.io/github/stars/jschr/bootstrap-modal) ![GitHub last commit](https://img.shields.io/github/last-commit/jschr/bootstrap-modal)](https://github.com/jschr/bootstrap-modal) - Extends the default Bootstrap Modal class. Responsive, stackable, ajax and more.
* [css-modal ![GitHub Repo Stars](https://img.shields.io/github/stars/drublic/css-modal) ![GitHub last commit](https://img.shields.io/github/last-commit/drublic/css-modal)](https://github.com/drublic/css-modal) - A modal built with pure CSS, enhanced with JavaScript.
* [jquery-popup-overlay ![GitHub Repo Stars](https://img.shields.io/github/stars/vast-engineering/jquery-popup-overlay) ![GitHub last commit](https://img.shields.io/github/last-commit/vast-engineering/jquery-popup-overlay)](https://github.com/vast-engineering/jquery-popup-overlay) - jQuery plugin for responsive and accessible modal windows and tooltips.
* [SweetAlert ![GitHub Repo Stars](https://img.shields.io/github/stars/t4t5/sweetalert) ![GitHub last commit](https://img.shields.io/github/last-commit/t4t5/sweetalert)](https://github.com/t4t5/sweetalert) - A beautiful replacement for JavaScript's "alert".
* [SweetAlert2 ![GitHub Repo Stars](https://img.shields.io/github/stars/sweetalert2/sweetalert2) ![GitHub last commit](https://img.shields.io/github/last-commit/sweetalert2/sweetalert2)](https://github.com/sweetalert2/sweetalert2) - A beautiful, responsive, highly customizable and accessible (WAI-ARIA) replacement for JavaScript's popup boxes. Zero dependencies.
* [baguetteBox.js ![GitHub Repo Stars](https://img.shields.io/github/stars/feimosi/baguetteBox.js) ![GitHub last commit](https://img.shields.io/github/last-commit/feimosi/baguetteBox.js)](https://github.com/feimosi/baguetteBox.js) - Simple and easy to use lightbox script written in pure JavaScript.
* [colorbox ![GitHub Repo Stars](https://img.shields.io/github/stars/jackmoore/colorbox) ![GitHub last commit](https://img.shields.io/github/last-commit/jackmoore/colorbox)](https://github.com/jackmoore/colorbox) **📦 Archived** - A light-weight, customizable lightbox plugin for jQuery.
* [Fancybox ![GitHub Repo Stars](https://img.shields.io/github/stars/fancyapps/ui) ![GitHub last commit](https://img.shields.io/github/last-commit/fancyapps/ui)](https://github.com/fancyapps/ui) **💰 Paid** - A library of JavaScript UI components that includes the best lightbox - Fancybox, the powerful Carousel, and the convenient Panzoom.
* [swipebox ![GitHub Repo Stars](https://img.shields.io/github/stars/brutaldesign/swipebox) ![GitHub last commit](https://img.shields.io/github/last-commit/brutaldesign/swipebox)](https://github.com/brutaldesign/swipebox) - A touchable jQuery lightbox.
* [jBox ![GitHub Repo Stars](https://img.shields.io/github/stars/stephanwagner/jBox) ![GitHub last commit](https://img.shields.io/github/last-commit/stephanwagner/jBox)](https://github.com/stephanwagner/jBox) **📦 Archived** - A jQuery plugin that makes it easy to create customizable tooltips, modal windows, image galleries and more.
* [lightGallery ![GitHub Repo Stars](https://img.shields.io/github/stars/sachinchoolur/lightGallery) ![GitHub last commit](https://img.shields.io/github/last-commit/sachinchoolur/lightGallery)](https://github.com/sachinchoolur/lightGallery) **💰 Paid** - A customizable, modular, responsive, lightbox gallery plugin.
* [screenfull.js ![GitHub Repo Stars](https://img.shields.io/github/stars/sindresorhus/screenfull) ![GitHub last commit](https://img.shields.io/github/last-commit/sindresorhus/screenfull)](https://github.com/sindresorhus/screenfull) - Simple wrapper for cross-browser usage of the JavaScript Fullscreen API.

### Scroll

* [scrollMonitor ![GitHub Repo Stars](https://img.shields.io/github/stars/stutrek/scrollmonitor) ![GitHub last commit](https://img.shields.io/github/last-commit/stutrek/scrollmonitor)](https://github.com/stutrek/scrollmonitor) - A simple and fast API to monitor elements as you scroll.
* [headroom ![GitHub Repo Stars](https://img.shields.io/github/stars/WickyNilliams/headroom.js) ![GitHub last commit](https://img.shields.io/github/last-commit/WickyNilliams/headroom.js)](https://github.com/WickyNilliams/headroom.js) - Give your pages some headroom. Hide your header until you need it.
* [onepage-scroll ![GitHub Repo Stars](https://img.shields.io/github/stars/peachananr/onepage-scroll) ![GitHub last commit](https://img.shields.io/github/last-commit/peachananr/onepage-scroll)](https://github.com/peachananr/onepage-scroll) - Create an Apple-like one page scroller website (iPhone 5S website) with One Page Scroll plugin.
* [iscroll ![GitHub Repo Stars](https://img.shields.io/github/stars/cubiq/iscroll) ![GitHub last commit](https://img.shields.io/github/last-commit/cubiq/iscroll)](https://github.com/cubiq/iscroll) **📦 Archived** - Smooth scrolling for the web.
* [skrollr ![GitHub Repo Stars](https://img.shields.io/github/stars/Prinzhorn/skrollr) ![GitHub last commit](https://img.shields.io/github/last-commit/Prinzhorn/skrollr)](https://github.com/Prinzhorn/skrollr) **📦 Archived** - Stand-alone parallax scrolling library for mobile (Android + iOS) and desktop. No jQuery. Just plain JavaScript (and some love).
* [parallax ![GitHub Repo Stars](https://img.shields.io/github/stars/wagerfield/parallax) ![GitHub last commit](https://img.shields.io/github/last-commit/wagerfield/parallax)](https://github.com/wagerfield/parallax) - Parallax Engine that reacts to the orientation of a smart device
* [stellar.js ![GitHub Repo Stars](https://img.shields.io/github/stars/markdalgleish/stellar.js) ![GitHub last commit](https://img.shields.io/github/last-commit/markdalgleish/stellar.js)](https://github.com/markdalgleish/stellar.js) - Parallax scrolling made easy.
* [plax ![GitHub Repo Stars](https://img.shields.io/github/stars/cameronmcefee/plax) ![GitHub last commit](https://img.shields.io/github/last-commit/cameronmcefee/plax)](https://github.com/cameronmcefee/plax) - JQuery powered parallaxing.
* [jparallax ![GitHub Repo Stars](https://img.shields.io/github/stars/stephband/jparallax) ![GitHub last commit](https://img.shields.io/github/last-commit/stephband/jparallax)](https://github.com/stephband/jparallax) - jQuery plugin for creating interactive parallax effect.
* [fullPage ![GitHub Repo Stars](https://img.shields.io/github/stars/alvarotrigo/fullPage.js) ![GitHub last commit](https://img.shields.io/github/last-commit/alvarotrigo/fullPage.js)](https://github.com/alvarotrigo/fullPage.js) **💰 Paid** - Create full screen pages fast and simple.
* [ScrollMenu ![GitHub Repo Stars](https://img.shields.io/github/stars/s-yadav/ScrollMenu) ![GitHub last commit](https://img.shields.io/github/last-commit/s-yadav/ScrollMenu)](https://github.com/s-yadav/ScrollMenu) - A new interface to replace your old boring scrollbar
* [Clusterize.js ![GitHub Repo Stars](https://img.shields.io/github/stars/NeXTs/Clusterize.js) ![GitHub last commit](https://img.shields.io/github/last-commit/NeXTs/Clusterize.js)](https://github.com/NeXTs/Clusterize.js) - Tiny vanilla JS plugin to display large data sets easily.
* [simpleParallax.js ![GitHub Repo Stars](https://img.shields.io/github/stars/geosigno/simpleParallax.js) ![GitHub last commit](https://img.shields.io/github/last-commit/geosigno/simpleParallax.js)](https://github.com/geosigno/simpleParallax.js) - A lightweight React & vanilla JavaScript library that adds a parallax effect to any image.
* [rellax ![GitHub Repo Stars](https://img.shields.io/github/stars/dixonandmoe/rellax) ![GitHub last commit](https://img.shields.io/github/last-commit/dixonandmoe/rellax)](https://github.com/dixonandmoe/rellax) - Lightweight, vanilla javascript parallax library
* [asscroll ![GitHub Repo Stars](https://img.shields.io/github/stars/ashthornton/asscroll) ![GitHub last commit](https://img.shields.io/github/last-commit/ashthornton/asscroll)](https://github.com/ashthornton/asscroll) **📦 Archived** - Ash's Smooth Scroll.
* [stroll ![GitHub Repo Stars](https://img.shields.io/github/stars/hakimel/stroll.js) ![GitHub last commit](https://img.shields.io/github/last-commit/hakimel/stroll.js)](https://github.com/hakimel/stroll.js) - CSS3 list scroll effects.
* [locomotive-scroll ![GitHub Repo Stars](https://img.shields.io/github/stars/locomotivemtl/locomotive-scroll) ![GitHub last commit](https://img.shields.io/github/last-commit/locomotivemtl/locomotive-scroll)](https://github.com/locomotivemtl/locomotive-scroll) - Detection of elements in viewport & smooth scrolling with parallax.
* [elevator.js ![GitHub Repo Stars](https://img.shields.io/github/stars/tholman/elevator.js) ![GitHub last commit](https://img.shields.io/github/last-commit/tholman/elevator.js)](https://github.com/tholman/elevator.js) - Finally, a "back to top" button that behaves like a real elevator.

### Menu

* [jQuery-menu-aim ![GitHub Repo Stars](https://img.shields.io/github/stars/kamens/jQuery-menu-aim) ![GitHub last commit](https://img.shields.io/github/last-commit/kamens/jQuery-menu-aim)](https://github.com/kamens/jQuery-menu-aim) - jQuery plugin to fire events when user's cursor aims at particular dropdown menu items. For making responsive mega dropdowns like Amazon's.
* [jQuery contextMenu ![GitHub Repo Stars](https://img.shields.io/github/stars/swisnl/jQuery-contextMenu) ![GitHub last commit](https://img.shields.io/github/last-commit/swisnl/jQuery-contextMenu)](https://github.com/swisnl/jQuery-contextMenu) - jQuery contextMenu plugin & polyfill.
* [Slideout ![GitHub Repo Stars](https://img.shields.io/github/stars/Mango/slideout) ![GitHub last commit](https://img.shields.io/github/last-commit/Mango/slideout)](https://github.com/Mango/slideout) - A touch slideout navigation menu for your mobile web apps.
* [Slide and swipe ![GitHub Repo Stars](https://img.shields.io/github/stars/JoanClaret/slide-and-swipe-menu) ![GitHub last commit](https://img.shields.io/github/last-commit/JoanClaret/slide-and-swipe-menu)](https://github.com/JoanClaret/slide-and-swipe-menu) - A sliding swipe menu that works with touchSwipe library.
* [mmenu ![GitHub Repo Stars](https://img.shields.io/github/stars/FrDH/mmenu-js) ![GitHub last commit](https://img.shields.io/github/last-commit/FrDH/mmenu-js)](https://github.com/FrDH/mmenu-js) - The best javascript plugin for app look-alike on- and off-canvas menus with sliding submenus for your website and webapp.

### Table/Grid

* [jTable ![GitHub Repo Stars](https://img.shields.io/github/stars/volosoft/jtable) ![GitHub last commit](https://img.shields.io/github/last-commit/volosoft/jtable)](https://github.com/volosoft/jtable) - A JQuery plugin to create AJAX based CRUD tables.
* [DataTables ![GitHub Repo Stars](https://img.shields.io/github/stars/DataTables/DataTablesSrc) ![GitHub last commit](https://img.shields.io/github/last-commit/DataTables/DataTablesSrc)](https://github.com/DataTables/DataTablesSrc/) **💰 Paid** - Enhance HTML tables.
* [Tabulator ![GitHub Repo Stars](https://img.shields.io/github/stars/tabulator-tables/tabulator) ![GitHub last commit](https://img.shields.io/github/last-commit/tabulator-tables/tabulator)](https://github.com/tabulator-tables/tabulator) - Interactive Tables and Data Grids for JavaScript.
* [Bootstrap Table ![GitHub Repo Stars](https://img.shields.io/github/stars/wenzhixin/bootstrap-table) ![GitHub last commit](https://img.shields.io/github/last-commit/wenzhixin/bootstrap-table)](https://github.com/wenzhixin/bootstrap-table) - An extended table for integration with some of the most widely used CSS frameworks.
* [floatThead ![GitHub Repo Stars](https://img.shields.io/github/stars/mkoryak/floatThead) ![GitHub last commit](https://img.shields.io/github/last-commit/mkoryak/floatThead)](https://github.com/mkoryak/floatThead) - Fixed <thead>. Doesn't need any custom css/html. Does what position:sticky can't
* [Masonry ![GitHub Repo Stars](https://img.shields.io/github/stars/desandro/masonry) ![GitHub last commit](https://img.shields.io/github/last-commit/desandro/masonry)](https://github.com/desandro/masonry) - Cascading grid layout plugin.
* [Packery ![GitHub Repo Stars](https://img.shields.io/github/stars/metafizzy/packery) ![GitHub last commit](https://img.shields.io/github/last-commit/metafizzy/packery)](https://github.com/metafizzy/packery) - Gapless, draggable grid layouts.
* [Isotope ![GitHub Repo Stars](https://img.shields.io/github/stars/metafizzy/isotope) ![GitHub last commit](https://img.shields.io/github/last-commit/metafizzy/isotope)](https://github.com/metafizzy/isotope) **💰 Paid** - Filter & sort magical layouts.
* [flexboxgrid ![GitHub Repo Stars](https://img.shields.io/github/stars/kristoferjoseph/flexboxgrid) ![GitHub last commit](https://img.shields.io/github/last-commit/kristoferjoseph/flexboxgrid)](https://github.com/kristoferjoseph/flexboxgrid) - Grid based on CSS3 flexbox.
* [Frappe Datatable ![GitHub Repo Stars](https://img.shields.io/github/stars/frappe/datatable) ![GitHub last commit](https://img.shields.io/github/last-commit/frappe/datatable)](https://github.com/frappe/datatable) - The Missing Javascript Datatable for the Web.

### UI Frameworks

* [Semantic UI ![GitHub Repo Stars](https://img.shields.io/github/stars/semantic-org/semantic-ui) ![GitHub last commit](https://img.shields.io/github/last-commit/semantic-org/semantic-ui)](https://github.com/semantic-org/semantic-ui) - A UI component framework based around useful principles from natural language.
* [W2UI ![GitHub Repo Stars](https://img.shields.io/github/stars/vitmalina/w2ui) ![GitHub last commit](https://img.shields.io/github/last-commit/vitmalina/w2ui)](https://github.com/vitmalina/w2ui) - UI widgets for modern apps. Data table, forms, toolbars, sidebar, tabs, tooltips, popups. All under 120kb (gzipped).
* [fluidity ![GitHub Repo Stars](https://img.shields.io/github/stars/mrmrs/fluidity) ![GitHub last commit](https://img.shields.io/github/last-commit/mrmrs/fluidity)](https://github.com/mrmrs/fluidity) - The worlds smallest fully-responsive css framework.
* [DataFormsJS ![GitHub Repo Stars](https://img.shields.io/github/stars/dataformsjs/dataformsjs) ![GitHub last commit](https://img.shields.io/github/last-commit/dataformsjs/dataformsjs)](https://github.com/dataformsjs/dataformsjs) - A minimal JavaScript Framework, standalone React and Web Components, and JSX Compiler for rapid development of high quality websites and single page applications.
* [EHTML ![GitHub Repo Stars](https://img.shields.io/github/stars/Guseyn/EHTML) ![GitHub last commit](https://img.shields.io/github/last-commit/Guseyn/EHTML)](https://github.com/Guseyn/EHTML) - Extended HTML.

### Boilerplates

* [html5-boilerplate ![GitHub Repo Stars](https://img.shields.io/github/stars/h5bp/html5-boilerplate) ![GitHub last commit](https://img.shields.io/github/last-commit/h5bp/html5-boilerplate)](https://github.com/h5bp/html5-boilerplate) - A professional front-end template for building fast, robust, and adaptable web apps or sites.
* [webplate ![GitHub Repo Stars](https://img.shields.io/github/stars/chrishumboldt/Webplate) ![GitHub last commit](https://img.shields.io/github/last-commit/chrishumboldt/Webplate)](https://github.com/chrishumboldt/Webplate) **📦 Archived** - An awesome front-end framework that lets you stay focused on building your site or app all the while remaining really easy to use.
* [Cerberus ![GitHub Repo Stars](https://img.shields.io/github/stars/emailmonday/Cerberus) ![GitHub last commit](https://img.shields.io/github/last-commit/emailmonday/Cerberus)](https://github.com/emailmonday/Cerberus) - Simple, but solid patterns for responsive HTML email templates and newsletters. Even in Outlook and Gmail.
* [this-is-responsive ![GitHub Repo Stars](https://img.shields.io/github/stars/bradfrost/this-is-responsive) ![GitHub last commit](https://img.shields.io/github/last-commit/bradfrost/this-is-responsive)](https://github.com/bradfrost/this-is-responsive) - This Is Responsive.
* [Wasp ![GitHub Repo Stars](https://img.shields.io/github/stars/wasp-lang/wasp) ![GitHub last commit](https://img.shields.io/github/last-commit/wasp-lang/wasp)](https://github.com/wasp-lang/wasp) - The batteries-included full-stack framework for the AI era.

### Images

* [Drift ![GitHub Repo Stars](https://img.shields.io/github/stars/strawdynamics/drift) ![GitHub last commit](https://img.shields.io/github/last-commit/strawdynamics/drift)](https://github.com/strawdynamics/drift) - Easily add "zoom on hover" functionality to your site's images. Lightweight, no-dependency JavaScript.
* [Magnificent.js ![GitHub Repo Stars](https://img.shields.io/github/stars/AndersDJohnson/magnificent.js) ![GitHub last commit](https://img.shields.io/github/last-commit/AndersDJohnson/magnificent.js)](https://github.com/AndersDJohnson/magnificent.js) - Zoom responsively, images & more, w/ jQuery.
* [Panolens.js ![GitHub Repo Stars](https://img.shields.io/github/stars/pchen66/panolens.js) ![GitHub last commit](https://img.shields.io/github/last-commit/pchen66/panolens.js)](https://github.com/pchen66/panolens.js) **📦 Archived** - Javascript panorama viewer based on Three.js
* [SnapDOM ![GitHub Repo Stars](https://img.shields.io/github/stars/zumerlab/snapdom) ![GitHub last commit](https://img.shields.io/github/last-commit/zumerlab/snapdom)](https://github.com/zumerlab/snapdom) - High-performance engine for capturing, modifying, and converting DOM elements into any format.

#### Image Processing

* [lena.js ![GitHub Repo Stars](https://img.shields.io/github/stars/davidsonfellipe/lena.js) ![GitHub last commit](https://img.shields.io/github/last-commit/davidsonfellipe/lena.js)](https://github.com/davidsonfellipe/lena.js) - Library for image processing.
* [pica ![GitHub Repo Stars](https://img.shields.io/github/stars/nodeca/pica) ![GitHub last commit](https://img.shields.io/github/last-commit/nodeca/pica)](https://github.com/nodeca/pica) - Resize image in browser with high quality and high speed.
* [ImageScript ![GitHub Repo Stars](https://img.shields.io/github/stars/imagescript/ImageScript) ![GitHub last commit](https://img.shields.io/github/last-commit/imagescript/ImageScript)](https://github.com/imagescript/ImageScript) - Image processing in pure TypeScript, from PNG to AVIF and JPEG XL.

### Video/Audio

* [prettyembed.js ![GitHub Repo Stars](https://img.shields.io/github/stars/mike-zarandona/PrettyEmbed.js) ![GitHub last commit](https://img.shields.io/github/last-commit/mike-zarandona/PrettyEmbed.js)](https://github.com/mike-zarandona/PrettyEmbed.js) - Prettier embeds for your YouTubes - with nice options like high-res preview images, advanced customization of embed options, and optional FitVids support.
* [flowplayer ![GitHub Repo Stars](https://img.shields.io/github/stars/flowplayer/flowplayer) ![GitHub last commit](https://img.shields.io/github/last-commit/flowplayer/flowplayer)](https://github.com/flowplayer/flowplayer) **📦 Archived** - The HTML5 video player for the web.
* [mediaelement ![GitHub Repo Stars](https://img.shields.io/github/stars/mediaelement/mediaelement) ![GitHub last commit](https://img.shields.io/github/last-commit/mediaelement/mediaelement)](https://github.com/mediaelement/mediaelement) - HTML5 <audio> or <video> player with support for MP4, WebM, and MP3 as well as HLS, Dash, YouTube, Facebook, SoundCloud and others with a common HTML5 MediaElement API, enabling a consistent UI in all browsers.
* [SoundJS ![GitHub Repo Stars](https://img.shields.io/github/stars/CreateJS/SoundJS) ![GitHub last commit](https://img.shields.io/github/last-commit/CreateJS/SoundJS)](https://github.com/CreateJS/SoundJS) - A Javascript library for working with Audio. It provides a consistent API for loading and playing audio on different browsers and devices.
* [video.js ![GitHub Repo Stars](https://img.shields.io/github/stars/videojs/video.js) ![GitHub last commit](https://img.shields.io/github/last-commit/videojs/video.js)](https://github.com/videojs/video.js) - Open source media player framework for HTML and React.
* [FitVids.js ![GitHub Repo Stars](https://img.shields.io/github/stars/davatron5000/FitVids.js) ![GitHub last commit](https://img.shields.io/github/last-commit/davatron5000/FitVids.js)](https://github.com/davatron5000/FitVids.js) - A lightweight, easy-to-use jQuery plugin for fluid width video embeds.
* [Ion.Sound ![GitHub Repo Stars](https://img.shields.io/github/stars/IonDen/ion.sound) ![GitHub last commit](https://img.shields.io/github/last-commit/IonDen/ion.sound)](https://github.com/IonDen/ion.sound) - JavaScript plugin for playing sounds and music in browsers.
* [photobooth-js ![GitHub Repo Stars](https://img.shields.io/github/stars/WolframHempel/photobooth-js) ![GitHub last commit](https://img.shields.io/github/last-commit/WolframHempel/photobooth-js)](https://github.com/WolframHempel/photobooth-js) - A widget that allows users to take their avatar pictures on your site.
* [clappr ![GitHub Repo Stars](https://img.shields.io/github/stars/clappr/clappr) ![GitHub last commit](https://img.shields.io/github/last-commit/clappr/clappr)](https://github.com/clappr/clappr) - An extensible, plugin-oriented, HTML5-first media player for the web.
* [ts-audio ![GitHub Repo Stars](https://img.shields.io/github/stars/EvandroLG/ts-audio) ![GitHub last commit](https://img.shields.io/github/last-commit/EvandroLG/ts-audio)](https://github.com/EvandroLG/ts-audio) - An agnostic library that makes it easy to work with AudioContext and create audio playlists in the browser.
* [AmplitudeJS ![GitHub Repo Stars](https://img.shields.io/github/stars/serversideup/amplitudejs) ![GitHub last commit](https://img.shields.io/github/last-commit/serversideup/amplitudejs)](https://github.com/serversideup/amplitudejs) - Open Source HTML5 Web Audio Library. Design your web audio player, the way you want. No dependencies required.
* [Liqvid ![GitHub Repo Stars](https://img.shields.io/github/stars/liqvidjs/liqvid) ![GitHub last commit](https://img.shields.io/github/last-commit/liqvidjs/liqvid)](https://github.com/liqvidjs/liqvid) - Library for interactive videos in React.
* [ffmpeg.js ![GitHub Repo Stars](https://img.shields.io/github/stars/Kagami/ffmpeg.js) ![GitHub last commit](https://img.shields.io/github/last-commit/Kagami/ffmpeg.js)](https://github.com/Kagami/ffmpeg.js) - Port of FFmpeg with Emscripten.
* [flv.js ![GitHub Repo Stars](https://img.shields.io/github/stars/bilibili/flv.js) ![GitHub last commit](https://img.shields.io/github/last-commit/bilibili/flv.js)](https://github.com/bilibili/flv.js) - HTML5 FLV Player.
* [hls.js ![GitHub Repo Stars](https://img.shields.io/github/stars/video-dev/hls.js) ![GitHub last commit](https://img.shields.io/github/last-commit/video-dev/hls.js)](https://github.com/video-dev/hls.js) - A JavaScript library that plays HLS in browsers with support for MSE.

### Typography

* [FlowType.JS ![GitHub Repo Stars](https://img.shields.io/github/stars/simplefocus/FlowType.JS) ![GitHub last commit](https://img.shields.io/github/last-commit/simplefocus/FlowType.JS)](https://github.com/simplefocus/FlowType.JS) - Web typography at its finest: font-size and line-height based on element width.
* [BigText ![GitHub Repo Stars](https://img.shields.io/github/stars/zachleat/BigText) ![GitHub last commit](https://img.shields.io/github/last-commit/zachleat/BigText)](https://github.com/zachleat/BigText) **📦 Archived** - jQuery plugin, calculates the font-size and word-spacing needed to match a line of text to a specific width.
* [circletype ![GitHub Repo Stars](https://img.shields.io/github/stars/peterhry/CircleType) ![GitHub last commit](https://img.shields.io/github/last-commit/peterhry/CircleType)](https://github.com/peterhry/CircleType) - A JavaScript library that lets you curve type on the web.
* [slabText ![GitHub Repo Stars](https://img.shields.io/github/stars/freqdec/slabText) ![GitHub last commit](https://img.shields.io/github/last-commit/freqdec/slabText)](https://github.com/freqdec/slabText) - A jQuery plugin for producing big, bold & responsive headlines
* [simple-text-rotator ![GitHub Repo Stars](https://img.shields.io/github/stars/peachananr/simple-text-rotator) ![GitHub last commit](https://img.shields.io/github/last-commit/peachananr/simple-text-rotator)](https://github.com/peachananr/simple-text-rotator) - Add a super simple rotating text to your website with little to no markup
* [novacancy.js ![GitHub Repo Stars](https://img.shields.io/github/stars/chuckyglitch/novacancy.js) ![GitHub last commit](https://img.shields.io/github/last-commit/chuckyglitch/novacancy.js)](https://github.com/chuckyglitch/novacancy.js) - Text Neon Golden effect jQuery plug-in
* [jquery-responsive-text ![GitHub Repo Stars](https://img.shields.io/github/stars/ghepting/jquery-responsive-text) ![GitHub last commit](https://img.shields.io/github/last-commit/ghepting/jquery-responsive-text)](https://github.com/ghepting/jquery-responsive-text) **📦 Archived** - Make your text sizing responsive!
* [FitText.js ![GitHub Repo Stars](https://img.shields.io/github/stars/davatron5000/FitText.js) ![GitHub last commit](https://img.shields.io/github/last-commit/davatron5000/FitText.js)](https://github.com/davatron5000/FitText.js) - A jQuery plugin for inflating web type.
* [Lettering.js ![GitHub Repo Stars](https://img.shields.io/github/stars/davatron5000/Lettering.js) ![GitHub last commit](https://img.shields.io/github/last-commit/davatron5000/Lettering.js)](https://github.com/davatron5000/Lettering.js) - A lightweight, easy to use Javascript <span> injector for radical Web Typography.

### Animations

* [velocity ![GitHub Repo Stars](https://img.shields.io/github/stars/julianshapiro/velocity) ![GitHub last commit](https://img.shields.io/github/last-commit/julianshapiro/velocity)](https://github.com/julianshapiro/velocity) - Accelerated JavaScript animation.
* [jquery.transit ![GitHub Repo Stars](https://img.shields.io/github/stars/rstacruz/jquery.transit) ![GitHub last commit](https://img.shields.io/github/last-commit/rstacruz/jquery.transit)](https://github.com/rstacruz/jquery.transit) - Super-smooth CSS3 transformations and transitions for jQuery.
* [bounce.js ![GitHub Repo Stars](https://img.shields.io/github/stars/tictail/bounce.js) ![GitHub last commit](https://img.shields.io/github/last-commit/tictail/bounce.js)](https://github.com/tictail/bounce.js) - Create beautiful CSS3 powered animations in no time.
* [GSAP ![GitHub Repo Stars](https://img.shields.io/github/stars/greensock/GSAP) ![GitHub last commit](https://img.shields.io/github/last-commit/greensock/GSAP)](https://github.com/greensock/GSAP) - High-performance JavaScript animation for anything JavaScript can touch. 100% free, including every plugin.
* [Dynamic.js ![GitHub Repo Stars](https://img.shields.io/github/stars/michaelvillar/dynamics.js) ![GitHub last commit](https://img.shields.io/github/last-commit/michaelvillar/dynamics.js)](https://github.com/michaelvillar/dynamics.js) - Javascript library to create physics-based animations.
* [animate.css ![GitHub Repo Stars](https://img.shields.io/github/stars/animate-css/animate.css) ![GitHub last commit](https://img.shields.io/github/last-commit/animate-css/animate.css)](https://github.com/animate-css/animate.css) - A cross-browser library of CSS animations. As easy to use as an easy thing.
* [textillate ![GitHub Repo Stars](https://img.shields.io/github/stars/jschr/textillate) ![GitHub last commit](https://img.shields.io/github/last-commit/jschr/textillate)](https://github.com/jschr/textillate) - A jquery plugin for CSS3 text animations.
* [move.js ![GitHub Repo Stars](https://img.shields.io/github/stars/visionmedia/move.js) ![GitHub last commit](https://img.shields.io/github/last-commit/visionmedia/move.js)](https://github.com/visionmedia/move.js) - CSS3 backed JavaScript animation framework.
* [animatable ![GitHub Repo Stars](https://img.shields.io/github/stars/LeaVerou/animatable) ![GitHub last commit](https://img.shields.io/github/last-commit/LeaVerou/animatable)](https://github.com/LeaVerou/animatable) - One property, two values, endless possiblities.
* [shuffle-images ![GitHub Repo Stars](https://img.shields.io/github/stars/peachananr/shuffle-images) ![GitHub last commit](https://img.shields.io/github/last-commit/peachananr/shuffle-images)](https://github.com/peachananr/shuffle-images) - The Simplest Way to shuffle through images in a Creative Way.
* [smoothState.js ![GitHub Repo Stars](https://img.shields.io/github/stars/miguel-perez/smoothState.js) ![GitHub last commit](https://img.shields.io/github/last-commit/miguel-perez/smoothState.js)](https://github.com/miguel-perez/smoothState.js) - Unobtrusive page transitions with jQuery.
* [Anime.js ![GitHub Repo Stars](https://img.shields.io/github/stars/juliangarnier/anime) ![GitHub last commit](https://img.shields.io/github/last-commit/juliangarnier/anime)](https://github.com/juliangarnier/anime) - JavaScript animation engine
* [Mo.js ![GitHub Repo Stars](https://img.shields.io/github/stars/mojs/mojs) ![GitHub last commit](https://img.shields.io/github/last-commit/mojs/mojs)](https://github.com/mojs/mojs) - The motion graphics toolbelt for the web
* [particles.js ![GitHub Repo Stars](https://img.shields.io/github/stars/VincentGarreau/particles.js) ![GitHub last commit](https://img.shields.io/github/last-commit/VincentGarreau/particles.js)](https://github.com/VincentGarreau/particles.js) - A lightweight JavaScript library for creating particles.
* [tsParticles ![GitHub Repo Stars](https://img.shields.io/github/stars/tsparticles/tsparticles) ![GitHub last commit](https://img.shields.io/github/last-commit/tsparticles/tsparticles)](https://github.com/tsparticles/tsparticles) - Easily create highly customizable JavaScript particles effects, confetti explosions and fireworks animations and use them as animated backgrounds for your website.
* [particles-bg ![GitHub Repo Stars](https://img.shields.io/github/stars/lindelof/particles-bg) ![GitHub last commit](https://img.shields.io/github/last-commit/lindelof/particles-bg)](https://github.com/lindelof/particles-bg) - React particles animation background component.
* [barbajs ![GitHub Repo Stars](https://img.shields.io/github/stars/barbajs/barba) ![GitHub last commit](https://img.shields.io/github/last-commit/barbajs/barba)](https://github.com/barbajs/barba) - Create badass, fluid and smooth transitions between your website's pages.
* [typicaljs ![GitHub Repo Stars](https://img.shields.io/github/stars/camwiegert/typical) ![GitHub last commit](https://img.shields.io/github/last-commit/camwiegert/typical)](https://github.com/camwiegert/typical) - Animated typing in ~400 bytes of JavaScript.
* [AutoAnimate ![GitHub Repo Stars](https://img.shields.io/github/stars/formkit/auto-animate) ![GitHub last commit](https://img.shields.io/github/last-commit/formkit/auto-animate)](https://github.com/formkit/auto-animate) - A zero-config, drop-in animation utility that adds smooth transitions to your web app. You can use it with React, Vue, or any other JavaScript application.

## Misc

* [echo ![GitHub Repo Stars](https://img.shields.io/github/stars/toddmotto/echo) ![GitHub last commit](https://img.shields.io/github/last-commit/toddmotto/echo)](https://github.com/toddmotto/echo) - Lazy-loading images with data-* attributes.
* [picturefill ![GitHub Repo Stars](https://img.shields.io/github/stars/scottjehl/picturefill) ![GitHub last commit](https://img.shields.io/github/last-commit/scottjehl/picturefill)](https://github.com/scottjehl/picturefill) **📦 Archived** - A responsive image polyfill for <picture>, srcset, sizes, and more
* [platform.js ![GitHub Repo Stars](https://img.shields.io/github/stars/bestiejs/platform.js) ![GitHub last commit](https://img.shields.io/github/last-commit/bestiejs/platform.js)](https://github.com/bestiejs/platform.js) **📦 Archived** - A platform detection library.
* [BitSet.js ![GitHub Repo Stars](https://img.shields.io/github/stars/rawify/BitSet.js) ![GitHub last commit](https://img.shields.io/github/last-commit/rawify/BitSet.js)](https://github.com/rawify/BitSet.js) - Fast arbitrary-length and infinite-complement bit sets with ranges, iteration, and bitwise operations
* [spoiler-alert ![GitHub Repo Stars](https://img.shields.io/github/stars/joshbuddy/spoiler-alert) ![GitHub last commit](https://img.shields.io/github/last-commit/joshbuddy/spoiler-alert)](https://github.com/joshbuddy/spoiler-alert) - A happy little bit of javascript to hide spoilers on your site.
* [list.js ![GitHub Repo Stars](https://img.shields.io/github/stars/javve/list.js) ![GitHub last commit](https://img.shields.io/github/last-commit/javve/list.js)](https://github.com/javve/list.js) - The perfect library for adding search, sort, filters and flexibility to tables, lists and various HTML elements. Built to be invisible and work on existing HTML.
* [mixitup ![GitHub Repo Stars](https://img.shields.io/github/stars/patrickkunka/mixitup) ![GitHub last commit](https://img.shields.io/github/last-commit/patrickkunka/mixitup)](https://github.com/patrickkunka/mixitup) **📦 Archived** - A high-performance, dependency-free library for animated filtering, sorting, insertion, removal and more.
* [jquery-match-height ![GitHub Repo Stars](https://img.shields.io/github/stars/liabru/jquery-match-height) ![GitHub last commit](https://img.shields.io/github/last-commit/liabru/jquery-match-height)](https://github.com/liabru/jquery-match-height) - a responsive equal heights plugin.
* [Array Explorer ![GitHub Repo Stars](https://img.shields.io/github/stars/sdras/array-explorer) ![GitHub last commit](https://img.shields.io/github/last-commit/sdras/array-explorer)](https://github.com/sdras/array-explorer) - A resource to help figure out what JavaScript array method would be best to use at any given time.
* [Object Explorer ![GitHub Repo Stars](https://img.shields.io/github/stars/sdras/object-explorer) ![GitHub last commit](https://img.shields.io/github/last-commit/sdras/object-explorer)](https://github.com/sdras/object-explorer) - A resource to help figure out what JavaScript object method would be best to use at any given time.
* [Clipboard.js ![GitHub Repo Stars](https://img.shields.io/github/stars/zenorocha/clipboard.js) ![GitHub last commit](https://img.shields.io/github/last-commit/zenorocha/clipboard.js)](https://github.com/zenorocha/clipboard.js) - Modern copy to clipboard. No Flash. Just 3kb gzipped.
* [ky ![GitHub Repo Stars](https://img.shields.io/github/stars/sindresorhus/ky) ![GitHub last commit](https://img.shields.io/github/last-commit/sindresorhus/ky)](https://github.com/sindresorhus/ky) - Tiny & elegant JavaScript HTTP client based on the Fetch API.
* [Fcal ![GitHub Repo Stars](https://img.shields.io/github/stars/5anthosh/fcal) ![GitHub last commit](https://img.shields.io/github/last-commit/5anthosh/fcal)](https://github.com/5anthosh/fcal) - Extensive math expression evaluator library for JavaScript and Node.js.
* [PicMo ![GitHub Repo Stars](https://img.shields.io/github/stars/joeattardi/picmo) ![GitHub last commit](https://img.shields.io/github/last-commit/joeattardi/picmo)](https://github.com/joeattardi/picmo) **📦 Archived** - JavaScript emoji picker. Any app, any framework.
* [iooxa ![GitHub Repo Stars](https://img.shields.io/github/stars/curvenote/article) ![GitHub last commit](https://img.shields.io/github/last-commit/curvenote/article)](https://github.com/curvenote/article) - Components for interactive scientific writing, reactive documents and explorable explanations.
* [Idyll ![GitHub Repo Stars](https://img.shields.io/github/stars/idyll-lang/idyll) ![GitHub last commit](https://img.shields.io/github/last-commit/idyll-lang/idyll)](https://github.com/idyll-lang/idyll) - Create explorable explanations and interactive essays.
* [javascript-algorithms ![GitHub Repo Stars](https://img.shields.io/github/stars/trekhleb/javascript-algorithms) ![GitHub last commit](https://img.shields.io/github/last-commit/trekhleb/javascript-algorithms)](https://github.com/trekhleb/javascript-algorithms) - Algorithms and data structures implemented in JavaScript with explanations and links to further readings.
* [FingerprintJS ![GitHub Repo Stars](https://img.shields.io/github/stars/fingerprintjs/fingerprintjs) ![GitHub last commit](https://img.shields.io/github/last-commit/fingerprintjs/fingerprintjs)](https://github.com/fingerprintjs/fingerprintjs) **💰 Paid** - The most advanced free and open-source browser fingerprinting library.
* [Peg.js ![GitHub Repo Stars](https://img.shields.io/github/stars/pegjs/pegjs) ![GitHub last commit](https://img.shields.io/github/last-commit/pegjs/pegjs)](https://github.com/pegjs/pegjs) - Parser generator for JavaScript.
* [lune ![GitHub Repo Stars](https://img.shields.io/github/stars/ryanseys/lune) ![GitHub last commit](https://img.shields.io/github/last-commit/ryanseys/lune)](https://github.com/ryanseys/lune) - Calculate the phases of the moon.
* [jsemu ![GitHub Repo Stars](https://img.shields.io/github/stars/fcambus/jsemu) ![GitHub last commit](https://img.shields.io/github/last-commit/fcambus/jsemu)](https://github.com/fcambus/jsemu) - A list of emulators written in the JavaScript programming language.
* [rrweb ![GitHub Repo Stars](https://img.shields.io/github/stars/rrweb-io/rrweb) ![GitHub last commit](https://img.shields.io/github/last-commit/rrweb-io/rrweb)](https://github.com/rrweb-io/rrweb) - record and replay the web.
* [enum-plus ![GitHub Repo Stars](https://img.shields.io/github/stars/shijistar/enum-plus) ![GitHub last commit](https://img.shields.io/github/last-commit/shijistar/enum-plus)](https://github.com/shijistar/enum-plus) - A drop-in replacement for native enum. Like native enum, but much better!

## Learning and References

### ES6

* [es6features ![GitHub Repo Stars](https://img.shields.io/github/stars/lukehoban/es6features) ![GitHub last commit](https://img.shields.io/github/last-commit/lukehoban/es6features)](https://github.com/lukehoban/es6features) - Overview of ECMAScript 6 features.
* [es6-features ![GitHub Repo Stars](https://img.shields.io/github/stars/rse/es6-features) ![GitHub last commit](https://img.shields.io/github/last-commit/rse/es6-features)](https://github.com/rse/es6-features) - ECMAScript 6: Feature Overview & Comparison.
* [es6-cheatsheet ![GitHub Repo Stars](https://img.shields.io/github/stars/DrkSephy/es6-cheatsheet) ![GitHub last commit](https://img.shields.io/github/last-commit/DrkSephy/es6-cheatsheet)](https://github.com/DrkSephy/es6-cheatsheet) - ES2015 [ES6] cheatsheet containing tips, tricks, best practices and code snippets.
* [ECMAScript 6 compatibility table ![GitHub Repo Stars](https://img.shields.io/github/stars/kangax/compat-table) ![GitHub last commit](https://img.shields.io/github/last-commit/kangax/compat-table)](https://github.com/kangax/compat-table) - ECMAScript compatibility tables.

### Worth Reading

* [You Don't Know JS ![GitHub Repo Stars](https://img.shields.io/github/stars/getify/You-Dont-Know-JS) ![GitHub last commit](https://img.shields.io/github/last-commit/getify/You-Dont-Know-JS)](https://github.com/getify/You-Dont-Know-JS) - A book series (2 published editions) on the JS language.
* [braziljs/js-the-right-way ![GitHub Repo Stars](https://img.shields.io/github/stars/jstherightway/js-the-right-way) ![GitHub last commit](https://img.shields.io/github/last-commit/jstherightway/js-the-right-way)](https://github.com/jstherightway/js-the-right-way) - An easy-to-read, quick reference for JS best practices, accepted coding standards, and links around the Web.
* [Roadmap.sh JavaScript Roadmap](https://roadmap.sh/javascript) - Step by step guide to learn JavaScript in 2026.
* [JavaScript Info ![GitHub Repo Stars](https://img.shields.io/github/stars/javascript-tutorial/en.javascript.info) ![GitHub last commit](https://img.shields.io/github/last-commit/javascript-tutorial/en.javascript.info)](https://github.com/javascript-tutorial/en.javascript.info) - Modern JavaScript Tutorial.

### Other Awesome Lists

* [sotayamashita/awesome-css ![GitHub Repo Stars](https://img.shields.io/github/stars/awesome-css-group/awesome-css) ![GitHub last commit](https://img.shields.io/github/last-commit/awesome-css-group/awesome-css)](https://github.com/awesome-css-group/awesome-css) - A curated contents of amazing CSS
* [emijrp/awesome-awesome ![GitHub Repo Stars](https://img.shields.io/github/stars/emijrp/awesome-awesome) ![GitHub last commit](https://img.shields.io/github/last-commit/emijrp/awesome-awesome)](https://github.com/emijrp/awesome-awesome) - A curated list of awesome curated lists of many topics.
* [bayandin/awesome-awesomeness ![GitHub Repo Stars](https://img.shields.io/github/stars/bayandin/awesome-awesomeness) ![GitHub last commit](https://img.shields.io/github/last-commit/bayandin/awesome-awesomeness)](https://github.com/bayandin/awesome-awesomeness) - A curated list of awesome awesomeness
* [sindresorhus/awesome ![GitHub Repo Stars](https://img.shields.io/github/stars/sindresorhus/awesome) ![GitHub last commit](https://img.shields.io/github/last-commit/sindresorhus/awesome)](https://github.com/sindresorhus/awesome) - 😎 Awesome lists about all kinds of interesting topics.
* [jnv/list ![GitHub Repo Stars](https://img.shields.io/github/stars/jnv/lists) ![GitHub last commit](https://img.shields.io/github/last-commit/jnv/lists)](https://github.com/jnv/lists) - The definitive list of lists (of lists) curated on GitHub and elsewhere
* [gianarb/angularjs ![GitHub Repo Stars](https://img.shields.io/github/stars/gianarb/awesome-angularjs) ![GitHub last commit](https://img.shields.io/github/last-commit/gianarb/awesome-angularjs)](https://github.com/gianarb/awesome-angularjs) **📦 Archived** - A list of awesome AngularJs services, directives, utilities and resources.
* [addyosmani/es6-tools ![GitHub Repo Stars](https://img.shields.io/github/stars/addyosmani/es6-tools) ![GitHub last commit](https://img.shields.io/github/last-commit/addyosmani/es6-tools)](https://github.com/addyosmani/es6-tools) - An aggregation of tooling for using ES6 today
* [ericdouglas/ES6-Learning ![GitHub Repo Stars](https://img.shields.io/github/stars/ericdouglas/ES6-Learning) ![GitHub last commit](https://img.shields.io/github/last-commit/ericdouglas/ES6-Learning)](https://github.com/ericdouglas/ES6-Learning) - List of resources to learn ECMAScript 6!
* [obetomuniz/awesome-webcomponents ![GitHub Repo Stars](https://img.shields.io/github/stars/obetomuniz/awesome-webcomponents) ![GitHub last commit](https://img.shields.io/github/last-commit/obetomuniz/awesome-webcomponents)](https://github.com/obetomuniz/awesome-webcomponents) - A curated list of awesome Web Components tools, articles and resources.
* [willianjusten/awesome-svg ![GitHub Repo Stars](https://img.shields.io/github/stars/willianjusten/awesome-svg) ![GitHub last commit](https://img.shields.io/github/last-commit/willianjusten/awesome-svg)](https://github.com/willianjusten/awesome-svg) - A curated list of SVG.
* [davidsonfellipe/awesome-wpo ![GitHub Repo Stars](https://img.shields.io/github/stars/davidsonfellipe/awesome-wpo) ![GitHub last commit](https://img.shields.io/github/last-commit/davidsonfellipe/awesome-wpo)](https://github.com/davidsonfellipe/awesome-wpo) - A curated list of Web Performance Optimization.
* [instanceofpro/awesome-backbone ![GitHub Repo Stars](https://img.shields.io/github/stars/sadcitizen/awesome-backbone) ![GitHub last commit](https://img.shields.io/github/last-commit/sadcitizen/awesome-backbone)](https://github.com/sadcitizen/awesome-backbone) - A list of resources for backbone.js
* [enaqx/awesome-react ![GitHub Repo Stars](https://img.shields.io/github/stars/enaqx/awesome-react) ![GitHub last commit](https://img.shields.io/github/last-commit/enaqx/awesome-react)](https://github.com/enaqx/awesome-react) - A collection of awesome things regarding React ecosystem
* [bolshchikov/js-must-watch ![GitHub Repo Stars](https://img.shields.io/github/stars/bolshchikov/js-must-watch) ![GitHub last commit](https://img.shields.io/github/last-commit/bolshchikov/js-must-watch)](https://github.com/bolshchikov/js-must-watch) - Must-watch videos about javascript
* [peterkokot/awesome-jquery ![GitHub Repo Stars](https://img.shields.io/github/stars/petk/awesome-jquery) ![GitHub last commit](https://img.shields.io/github/last-commit/petk/awesome-jquery)](https://github.com/petk/awesome-jquery) - A curated list of awesome jQuery plugins, resources and other shiny things.
* [MaximAbramchuck/awesome-interviews ![GitHub Repo Stars](https://img.shields.io/github/stars/DopplerHQ/awesome-interview-questions) ![GitHub last commit](https://img.shields.io/github/last-commit/DopplerHQ/awesome-interview-questions)](https://github.com/DopplerHQ/awesome-interview-questions) **📦 Archived** - A curated awesome list of lists of interview questions. Feel free to contribute!
* [denolib/awesome-deno ![GitHub Repo Stars](https://img.shields.io/github/stars/denolib/awesome-deno) ![GitHub last commit](https://img.shields.io/github/last-commit/denolib/awesome-deno)](https://github.com/denolib/awesome-deno) - Curated list of awesome things related to Deno
* [apvarun/awesome-bun ![GitHub Repo Stars](https://img.shields.io/github/stars/oven-sh/awesome-bun) ![GitHub last commit](https://img.shields.io/github/last-commit/oven-sh/awesome-bun)](https://github.com/oven-sh/awesome-bun) - A curated list of awesome things related to Bun

## Contributing

Contributions welcome! Read the [contribution guidelines](.github/CONTRIBUTING.md) first and follow the [code of conduct](.github/CODE_OF_CONDUCT.md).

## License

[![CC0](https://licensebuttons.net/p/zero/1.0/88x31.png)](https://creativecommons.org/publicdomain/zero/1.0/)

To the extent possible under law, [chencheng](https://github.com/sorrycc) has waived all copyright and related or neighboring rights to this work.
