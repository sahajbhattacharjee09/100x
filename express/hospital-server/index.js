// an in memory hospital
const express = require("express");
const app = express();
const users = [{
    name: "john",
    kidneys: [{
        healthy: false
    }]
}];

app.use(express.json());
//query parameter
app.get("/" , function(req , res){
    const johnkidneys = users[0].kidneys;
    const noofkidneys = johnkidneys.length;
    let noofhealthykidneys = 0;
    for(let i=0 ; i<noofkidneys; i++){
        if(johnkidneys[i].healthy){
            noofhealthykidneys += 1;
        }
    }
    let noofunhealthykidneys = noofkidneys - noofhealthykidneys;
    res.json({
        noofkidneys,
        noofhealthykidneys,
        noofunhealthykidneys
    })
})
//add a healthy/unhealthy kideny
//usually send data in the body
app.post("/" , function(req,res){
    const ishealthy = req.body.ishealthy;
    users[0].kidneys.push({
        healthy : ishealthy
    })
    res.json({
        msg : "done!"
    })
})

app.put("/" , function(req,res){
     for(let i=0 ; i<users[0].kidneys.length; i++){
        users[0].kidneys[i].healthy = true;
     }
     res.json({});
})

//user can remove a kidney

app.delete("/" , function(req,res){
    //edge cases their must be one unhealthy kidney to delete
    let hasunhealthy = false;
    for(let i=0 ; i<users[0].kidneys.length; i++){
        if(!users[0].kidneys[i].healthy){
            hasunhealthy = true;
            break;
        }
     }
     if(!hasunhealthy){
        res.status(411).json({
            msg:"no unhealthy kidney to delete"
        })
        return;
     }
    const newkidneys = [];
    for(let i=0 ; i<users[0].kidneys.length; i++){
        if(users[0].kidneys[i].healthy){
            newkidneys.push(users[0].kidneys[i]);
        }
     }
     users[0].kidneys = newkidneys;
     res.json({
        msg: "done"
     })
})

app.listen(3000);

