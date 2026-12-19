function checkProduct(productId) {
    return new Promise((resolve, reject) => {
        if (!productId) {
           return reject("you don't have to add Product first You have to add Product then after") 
        }
        resolve({productId:productId,Product_name:"Iphone-18",quantity:2})
    })
    
}

function checkPayment(amount) {
    return new Promise((resolve, reject) => {
        if (amount>0) {
            resolve({amount:amount,payment_message:"Payment_sucessfully"})
        }else{
            reject("failed to add")
        }

    })
}

function placeOrder(productId,amount) {
    return new Promise((resolve, reject) => {
        if (!productId || !amount) {
         reject("you have to add Product_id and amount")
        }
        resolve({productId:productId,amount:amount,Order_confirm:"Completed"})
    })
}

async function showall() {
    try {
        const data=await checkProduct(102875)
        const demo=await checkPayment(20000)

        const result=await Promise.all([data,demo])
        console.log(result);

        const anil=result.map((item)=>{
            console.log(anil);
            
        })
        
        
    } catch (error) {
        console.log(error);
        
        
    }
    
}
showall()