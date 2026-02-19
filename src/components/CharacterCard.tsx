import type { Character } from "../types/Character";

interface Props {
  character: Character;
}

export const CharacterCard = ({ character }: Props) => {
  return (
    <div className="mainContainer">
      <div className="characterDataContainer">
        <h2>{character.name}</h2>
        <p>Género: {character.gender}</p>
        <p>Año Nacimiento: {character.birth_year}</p>
      </div>
    </div>
  );
};
