const User = require('../utils/User.js');
const addEntries = async (req,res) => {
    const {email,name} = req.body;
    try{
         const student = await User.create({ email, name });  
         if(!student){
            res.status(400).json({
                message: "Failed to create student"
            })
         }else{
            res.status(201).json({
                message: "student created successfully"
            })
         }
    }catch(err){
        res.status(500).json({
            message: err.message
        })
    }        
}

const updateEntries = async (req, res) => {
    const { id } = req.params;
    const { email, name } = req.body;
    const student = await User.findByPk(id);
    if (!student) {
        return res.status(404).json({
            message: "student not found"
        });
    }
    else{
        student.email = email;
        student.name = name;
        await student.save();
        res.status(200).json({
            message: "student updated successfully"
        });
    }
};


const deleteEntries = async (req, res) => {
    try {
    const { id } = req.params;
    const student = await User.findByPk(id);
    if (!student) {
        return res.status(404).json({
            message: "student not found"
        });
    }
    await student.destroy();
    res.status(200).json({
        message: "student deleted successfully"
    });
}catch (err) {  
    res.status(500).json({
        message: err.message
    }); 
};

};



const showEntries = async (req, res) => {
    try {
        const students = await User.findAll();
        res.status(200).json({
            students: students
        });
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
        console.log(`the error is ${err.message}`);
    }
}

module.exports = {
    addEntries,
    updateEntries,
    deleteEntries,
    showEntries
}