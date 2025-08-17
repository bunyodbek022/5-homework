function fiftyThirtyTwenty(num){
    let obj={}
    obj['ilm']=num*(1/2)
    obj["harajat"]=num*(3/10)
    obj["kelajak"]=num*(1/5)
    for(let key in obj){
        alert(`${key} : ${obj[key]}`)
    }
}
fiftyThirtyTwenty(10000)