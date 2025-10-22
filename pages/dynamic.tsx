import { NextPage, GetServerSideProps } from "next";
import { useEffect, useState } from "react";
import { Container, Row, Col } from "reactstrap";

interface ApiResponse {
  name: string;
  timestamp: string;
}

interface DynamicProps {
  serverSideData: ApiResponse;
}

export const getServerSideProps: GetServerSideProps<DynamicProps> = async () => {
  const serverSideData: ApiResponse = await fetch(
    `${process.env.NEXT_PUBLIC_APIURL}/api/hello`
  ).then((res) => res.json());

  return {
    props: { serverSideData },
  };
};

const Dynamic: NextPage<DynamicProps> = ({ serverSideData }) => {
  const [clientSideData, setClientSideData] = useState<ApiResponse>();

  useEffect(() => {
    const fetchData = async () => {
      const data = await fetch("/api/hello").then((res) => res.json());
      setClientSideData(data);
    };
    fetchData();
  }, []);

  return (
    <Container tag="main">
      <h1 className="my-5">Como funcionam as renderizações do Next.js</h1>
      <Row>
        <Col>
          <h3>Gerado no servidor:</h3>
          <h2>{new Date(serverSideData.timestamp).toLocaleString()}</h2>
        </Col>
        <Col>
          <h3>Gerado no cliente:</h3>
          <h2>
            {clientSideData
              ? new Date(clientSideData.timestamp).toLocaleString()
              : "Carregando..."}
          </h2>
        </Col>
      </Row>
    </Container>
  );
};

export default Dynamic;
