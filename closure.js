"use strict";

console.log("work");

const a = 10;

/* 
GlobalExecutionContext = {
	LexicalEnvironment = {
			a: 10,
			

			outerLink: null
	}

	VariableEnvironment = {
			tmp,
			i: 5
	}



	thisBinding: Part II
}
*/

function tmp(param1) {
  console.log({ a });

  var myVar = "alskdjfalksdjf";
}

tmp();

// [[Environment]]

function main() {
  const a = 100;

  tmp();
}

const level1 = () => {
  const t = "a";

  const level2 = () => {
    const level3 = () => {
      console.log({ t });
    };

    level3();
  };

  level2();
};

level1();

/* 
TmpExecutionContext = {

	LexicalEnvironment = {
			param1,

			outerLink: GlobalExecutionContext/LexicalEnvironment


			IfLexicalEnvironment {
					a: 'hello',

					outerLink: TmpExecutionContext/LexicalEnvironment
			}
	}


	thisBinding: Part II

}
*/

for (var i = 0; i < 5; i += 1) {
  const innerFunc = (i) => {
    setTimeout(() => {
      console.log({ i });
    }, 0);
  };

  innerFunc(i);
}
