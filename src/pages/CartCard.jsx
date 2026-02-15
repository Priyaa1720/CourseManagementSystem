import React from "react";

const CartCard = ({ author, title, image, desc, duration, price }) => {
  return (
    <div className="flex bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden">
      
      {/* Image */}
      <img
        src={image}
        alt={title}
        className="h-32 w-32 object-cover"
      />

      {/* Content */}
      <div className="flex flex-col justify-between p-4 flex-grow">
        <div>
          <h2 className="text-lg font-semibold text-gray-800 line-clamp-1">
            {title}
          </h2>

          <p className="mt-1 text-sm text-gray-600 line-clamp-2">
            {desc}
          </p>

          <span className="mt-2 block text-sm font-medium text-gray-700">
            By {author}
          </span>
        </div>

        {/* Footer */}
        <div className="mt-3 flex items-center justify-between text-sm">
          <span className="text-gray-500">
            {parseInt(duration)} months
          </span>

          <span className="text-lg font-bold text-blue-600">
            ${price}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CartCard;
