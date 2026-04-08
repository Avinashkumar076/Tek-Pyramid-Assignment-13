type User = {
  name: string;
  email: string;
  age: number;
};

type Props = {
  user: User[];
};

export default function Userinfo({ user }: Props) {
  const [userInf] = user;

  if (!userInf) return <p>No user found</p>;

  const { name, email, age } = userInf;

  return (
    <>
      <h4>Welcome user: {name}</h4>
      <p>Email: {email}</p>
      <p>Age: {age}</p>
    </>
  );
}
