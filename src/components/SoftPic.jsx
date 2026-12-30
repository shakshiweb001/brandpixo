// A blog picture on a light mat with a soft shadow on all four sides. Takes the same props as <img>.
export default function SoftPic({ as: Tag = 'span', className = '', alt = '', ...img }) {
  return (
    <Tag className={`soft-pic ${className}`}>
      <span>
        <img alt={alt} {...img} />
      </span>
    </Tag>
  );
}
