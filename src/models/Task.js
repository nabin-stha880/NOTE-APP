const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [100, 'Title must not exceed 100 characters'],
      validate: {
        validator: (value) => typeof value === 'string' && value.trim().length > 0,
        message: 'Title cannot be empty'
      }
    },
    description: {
      type: String,
      trim: true,
      default: undefined
    },
    isCompleted: {
      type: Boolean,
      default: false
    },
    dueDate: {
      type: Date,
      default: undefined
    }
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: {
      virtuals: true,
      transform: (_document, returned) => {
        returned.id = returned._id.toString();
        delete returned._id;
        return returned;
      }
    }
  }
);

module.exports = mongoose.model('Task', taskSchema);
