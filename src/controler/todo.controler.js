import express from "express";
import mongoose from "mongoose";
import Todo from "../models/models.js";

const addTodo = async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title || !description) {
        return res.status(400).json({
            message: "Title aur description dono chahiye",
        });
    }
    const todo = await Todo.create({ title, description });
    res.status(201).json({
        message: "Todo add ho gaya",
        todo,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllTodos = async (req, res) => {
  try {
    const todos = await Todo.find();
    res.status(200).json({
        todos : todos,
    });
  }
    catch (error) { 
        res.status(500).json({ message: error.message });
    }
};

const getSingleTodo = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "ID ghalat hain bhai",
            });
        }
        const todo = await Todo.findById(id);
        if (!todo){
            res.status(404).json({
                message: "Todo nahi mila",
            });
            return;
        }
        return;
            res.status(200).json({
                todo,
            });
    } catch (error) {
        res.status(500).json({ message: error.message });   

    }
};


const deleteTodo = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "ID ghalat hain bhai",
            });
        }
        const todo = await Todo.findOneAndDelete(id);
        if (!todo){
            res.status(404).json({
                message: "Todo nahi mila",
            });
            return;
        }
        res.status(200).json({
            message: "Todo delete ho gaya",
        });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
        };
        



        const updateTodo = async (req, res) => {
            try {
                const { id } = req.params;
                if (!mongoose.Types.ObjectId.isValid(id)) {
                    return res.status(400).json({
                        message: "ID ghalat hain bhai",
                    });
                }
                const todo = await Todo.findOneAndUpdate(id, req.body, { new: true });
                if (!todo){
                    res.status(404).json({  
                        message: "Todo nahi mila",
                    });
                    return;
                }
                res.status(200).json({
                    message: "Todo update ho gaya",
                    todo,
                });
            } catch (error) {
                res.status(500).json({ message: error.message });
            }
        };

        export { addTodo, getAllTodos, getSingleTodo, deleteTodo, updateTodo };
