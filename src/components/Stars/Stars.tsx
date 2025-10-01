import Star from "../Star/Star"

type StarsProps = {
  count: number;
}

export default function Stars({ count }: StarsProps) {
  if (count < 1 || count > 5) {
    return
  }
  return (
    <ul className="card-body-stars">   
      {Array(count).fill(undefined).map((_, index) => (
        <li key={index}>
          <Star />
        </li>        
      ))}
  </ul>
  )
}
