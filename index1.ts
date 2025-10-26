import inquirer from "inquirer";
import chalk from 'chalk';

console.log(`\n @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@`);

console.log(`\n @@@@@@@@@@@@@@@@@@@@@@@@@@ WELCOM TO OUR CATTLE MARKET @@@@@@@@@@@@@@@@@@@@@@@@@@@`);

console.log(`\n @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@`);

async function userdetails() {
    let shopkeeperInput = await inquirer.prompt(
        {
        type: 'list',
        name : 'askquestion',
        message : 'How may i help you',
        choices : ['buy animal', 'view animal', 'exit']
    
    });
    
    if (shopkeeperInput.askquestion === 'buy animal') {
         addanimal()
        
    }
    
    if (shopkeeperInput.askquestion === 'view animal') {
        viewanimal()
       
    }if (shopkeeperInput.askquestion === 'exit'){
        console.log(`Thank you for coming`);
        
    }

    
}

userdetails()

async function addanimal() {
    let userdemand = await inquirer.prompt([{
        
            type : 'list',
            name : 'customerChoices',
            message : 'Which animal would you like to buy?',
            choices : ['cow','goat','camel','sheep']
        },
        
        {
            type : 'list',
            name : 'quentity',
            message : 'how many animal would you like to buy?',
            choices : [1,2,3,4,5],
    }]);
    console.log(chalk.hex("C39BD3")(`\n Done 👍  This ${userdemand.customerChoices} has been add in your cart`));
    userdetails()  
}

function viewanimal(userdemand) {
    console.log(` You bought ${userdemand.customerChoices} and quntity ${userdemand.quentity}`);
    userdetails()
    // console.log(`congratulation You bougth ${userdemand.customerChoices} and quntity ${}`);
    
}

