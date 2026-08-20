console.log("this");

/* This для обычной функции (function)

1) Если функция используется в качестве функции-конструктора — this = {}
2) Если функция создается с помощью метода .bind(customThis) — this = customThis
3) Если функция вызывается через методы .call(customThis)/.apply(customThis) — this = customThis
4) Если функция вызывается как метод на каком-то объекте obj.myFunc() — this = obj
5) Если функция вызывается сама по себе, то this = globalThis

*/

function printThis() {
  console.log(this);
}

const myBindPrintThis = printThis.bind({ a: 10 }).bind({ a: 20 });

// myBindPrintThis();
// new myBindPrintThis();
// myBindPrintThis.call({ a: 30 });

const myObj = {
  key: "value",
  method() {
    console.log("Function this:", this);

    return function () {
      console.log("Inner arrow function", this);
    };
  },
  arrowMethod: () => {
    console.log("Arrow this:", this);
  },
};

// const outerMethod = myObj.method;
// setTimeout(myObj.method);

// const myBindArrowThis = myObj.arrowMethod.bind({ a: 500 });

// myBindArrowThis();

setTimeout(myObj.method(), 3e3);
