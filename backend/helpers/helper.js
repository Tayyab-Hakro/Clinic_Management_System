
export const Errorhanlder = ( res) =>{
    return res.status(200).json({success : false , message : "failed " , error})
}
export const Successhanlder = ( res) =>{
    return res.status(200).json({success : true , message : "process is completed"})
}