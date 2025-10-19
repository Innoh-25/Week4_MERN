const express = require('express');
const Note = require('../models/Notes');
const router = express.Router();

//GET /api/notes?userId=abc123
router.get('/', async (req, res) => {
    try {
        const { userId } = req.query;
        const filter = userId ? { userId } : {};
        const notes = await Note.find(filter).sort({ createdAt: -1 });
        res.json(notes);
    } catch (error) {
        console.error('Error fetching notes:', error);
        res.status(500).json({ message: "Failed to fetch notes", error: error.message });
    }
});

//POST /api/notes =>CREATE
router.post("/", async (req,res)=>{
    try {
        const {title, content, userId} = req.body;
        if(!title) return res.status(400).json({message: "Provide the title bwana!"});

        const note = await Note.create({title, content, userId});
        res.status(201).json(note);
    } catch (error) {
        console.error('Error creating note:', error);
        res.status(500).json({ message: "Failed to create note", error: error.message });
    }
});


//PUT /api/notes/:id => UPDATE
router.put("/:id", async (req,res)=>{
    const{ id } = req.params;
    const { title, content } = req.body;

    const updated = await Note.findByIdAndUpdate(
        id,
        {$set: {title, content}},
        {new: true}
    );

    if (!updated) return res.status(404).json({message: "Note not found"});
    res.json(updated);
});

//DELETE

router.delete("/:id", async (req,res)=>{
    const { id }=req.params;
    const result = await Note.deleteOne({_id:id});
    if (result.deletedCount === 0) return res.status(404).json({message: "Oooops! There is nothing for you to delete"});
    res.json({ok: true})
    
});

module.exports = router;