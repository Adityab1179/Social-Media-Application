const mongoose=require('mongoose')
const userModel=mongoose.Schema({
    fullName:{
        type:String,
        required:true
    },
    username:{
        type:String,
        required:[true,"Username is required"],
        unique:[true,"Username is already taken"]
    },
    email:{
        type:String,
        required:[true,"email is required"],
        unique:[true,"email is already associated to other account"]
    },
    password:{
        type:String,
        required:true
    },
    bio:{
        type:String
    },
    profileImage:{
        type:String,
        default:"https://preview.redd.it/my-little-sister-asked-why-i-have-a-bitten-donut-as-my-v0-gkvotat6phzd1.jpeg?auto=webp&s=abb28bc8aa0e4bd323ccaeffd1e1ca946c346667"
         
    }
})

module.exports=mongoose.model('users',userModel);