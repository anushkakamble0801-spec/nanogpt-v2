
from pathlib import Path

import torch

from src.model import GPTLanguageModel


class GPTModelService:

    def __init__(self):
        self.device = (
            "mps" if torch.backends.mps.is_available()
            else "cpu"
        )

        checkpoint_path = (
            Path(__file__).resolve().parent.parent
            / "src"
            / "outputs"
            / "gpt_model.pt"
        )

        checkpoint = torch.load(
            checkpoint_path,
            map_location=self.device,
            weights_only=False
        )

        self.stoi = checkpoint["stoi"]
        self.itos = checkpoint["itos"]

        self.model = GPTLanguageModel(
            **checkpoint["config"]
        ).to(self.device)

        self.model.load_state_dict(
            checkpoint["model_state_dict"]
        )

        self.model.eval()

    def generate(
        self,
        prompt,
        max_new_tokens=200,
        temperature=0.8,
        top_k=10
    ):

        # Validate prompt characters
        unknown_chars = [
            char for char in prompt
            if char not in self.stoi
        ]

        if unknown_chars:
            raise ValueError(
                "Prompt contains characters outside the model vocabulary."
            )

        # Encode characters into token IDs
        encoded = [self.stoi[char] for char in prompt]

        if not encoded:
            encoded = [self.stoi["\n"]]

        context = torch.tensor(
            [encoded],
            dtype=torch.long,
            device=self.device
        )

        # Generate new tokens
        generated = self.model.generate(
            context,
            max_new_tokens=max_new_tokens,
            temperature=temperature,
            top_k=top_k
        )

        # Decode token IDs into text
        result = "".join(
            self.itos[int(token)]
            for token in generated[0].tolist()
        )

        return result
