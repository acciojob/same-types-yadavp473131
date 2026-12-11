function parseInput(val){
	let value = val.trim();

	if(value==="NaN"){
		return NaN;
	}
	try{
		return JSON.parse(value);
	}catch{
		return value;
	}
}

function isSameType(value1, value2) {
  //your js code here
	
	// if(Number.isNaN(value1) && Number.isNaN(value2)){
	// 	return true;
	// }
	return (typeof value1 === typeof value2);
}

// do not change the code below.
let value1 = parseInput(prompt("Enter Start of the Range."));
let value2 = parseInput(prompt("Enter End Of the Range."));
alert(isSameType(value1, value2));


