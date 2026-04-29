import tensorflow as tf
import numpy as np
import cv2
import os
import random

# ===============================
# GRAD-CAM HEATMAP FUNCTION
# ===============================

def generate_heatmap(model, img_array):

    try:

        # Ensure model is called once
        preds = model.predict(img_array)

        # Find last conv layer automatically
        last_conv_layer = None

        for layer in reversed(model.layers):

            if "conv" in layer.name:

                last_conv_layer = layer.name

                break

        if last_conv_layer is None:

            print("No Conv Layer Found")

            return None


        with tf.GradientTape() as tape:

            x = tf.convert_to_tensor(img_array, dtype=tf.float32)
            conv_outputs = None

            for layer in model.layers:
                x = layer(x)
                if layer.name == last_conv_layer:
                    conv_outputs = x
                    tape.watch(conv_outputs)

            predictions = x
            class_idx = np.argmax(predictions[0])
            loss = predictions[:, class_idx]


        grads = tape.gradient(
            loss,
            conv_outputs
        )


        pooled_grads = tf.reduce_mean(
            grads,
            axis=(0, 1, 2)
        )


        conv_outputs = conv_outputs[0]


        heatmap = conv_outputs @ pooled_grads[..., tf.newaxis]

        heatmap = tf.squeeze(heatmap)

        heatmap = tf.maximum(
            heatmap,
            0
        )

        max_val = tf.reduce_max(heatmap)
        if max_val != 0:
            heatmap /= max_val

        if hasattr(heatmap, 'numpy'):
            heatmap = heatmap.numpy()

        return heatmap


    except Exception as e:
        import traceback
        traceback.print_exc()
        print("Heatmap Error:", e)
        return None



# ===============================
# SAVE HEATMAP IMAGE
# ===============================

def save_heatmap(heatmap, original_img):

    try:

        if heatmap is None:

            return None


        heatmap = cv2.resize(
            heatmap,
            (
                original_img.shape[1],
                original_img.shape[0]
            )
        )


        heatmap = np.uint8(
            255 * heatmap
        )


        heatmap = cv2.applyColorMap(
            heatmap,
            cv2.COLORMAP_JET
        )


        superimposed_img = cv2.addWeighted(
            original_img,
            0.6,
            heatmap,
            0.4,
            0
        )


        if not os.path.exists("heatmaps"):

            os.makedirs("heatmaps")


        filename = f"heatmap_{random.randint(10000,99999)}.png"

        path = os.path.join(
            "heatmaps",
            filename
        )


        cv2.imwrite(
            path,
            superimposed_img
        )


        return filename


    except Exception as e:
        import traceback
        traceback.print_exc()
        print("Save Heatmap Error:", e)
        return None