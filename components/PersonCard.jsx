const PersonCard = ({ person, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-white border-2 border-purple-500 rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105 min-w-[180px] text-center group hover:border-purple-600"
    >
      <div className="text-3xl mb-2">{person.photo || '👤'}</div>
      <div className="font-bold text-gray-800 group-hover:text-purple-600 transition-colors text-lg">
        {person.name}
      </div>
      <div className="text-sm text-gray-600 mt-1">
        {person.birthYear && `Born: ${person.birthYear}`}
      </div>
      {person.occupation && (
        <div className="text-xs text-blue-600 mt-1">{person.occupation}</div>
      )}

      {person.spouse && (
        <div className="text-xs text-gray-500 mt-2 border-t pt-2">
          💍 {person.spouse.name}
        </div>
      )}

      {person.children && person.children.length > 0 && (
        <div className="text-xs text-green-600 mt-1 font-semibold">
          👨‍👩‍👧‍👦 {person.children.length} child
          {person.children.length > 1 ? 'ren' : ''}
        </div>
      )}
    </div>
  );
};

export default PersonCard;
