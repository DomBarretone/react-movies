import { Card, Col, Row } from "antd";
import Meta from "antd/es/card/Meta";
import { useDispatch, useSelector } from "react-redux";
import { DeleteOutlined } from "@ant-design/icons";
import { removeMovie } from "../../../infrastructure/store/features/favs";

export function Favs() {
    const dispatch = useDispatch();
    const favorites = useSelector((state) => state.favs.movies);
    return (
        <div className="container">
            <Row gutter={[24, 24]}>
                {" "}
                {favorites.map((movie) => (
                    <Col span={6}>
                        <Card
                            hoverable
                            cover={
                                <img
                                    alt="example"
                                    src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                                />
                            }
                            actions={[
                                <DeleteOutlined
                                    onClick={() => dispatch(removeMovie(movie))}
                                />,
                            ]}
                        >
                            <Meta title={movie.title} />{" "}
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    );
}
