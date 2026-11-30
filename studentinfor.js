class TestResult{
    constructor(testName,status){
        this.testName = testName;
        this.status = status;
    }
    showResult(){
        console.log("Test Name: ",this.testName);
        console.log("Status: ",this.status);
        console.log();
    }
}
let testnam = new TestResult("Login Test","Passed");
testnam.showResult();
let stats = new TestResult("Checkout Test","Failed");
stats.showResult();


