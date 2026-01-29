export default function PastePage({ content }) {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Paste</h1>

      {/* Safe rendering */}
      <pre>{content}</pre>
    </div>
  );
}

export async function getServerSideProps(context) {
  const res = await fetch(
    `${process.env.BASE_URL}/api/pastes/${context.params.id}`
  );

  if (!res.ok) {
    return { notFound: true };
  }

  const data = await res.json();

  return {
    props: {
      content: data.content,
    },
  };
}
