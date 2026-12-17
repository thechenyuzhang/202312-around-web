import React, { useState, useEffect } from "react";
import { Tabs, message, Row, Col } from "antd";
import axios from "axios";

import SearchBar from "./SearchBar";
import { SEARCH_KEY, BASE_URL, TOKEN_KEY } from "../constants";
import PhotoGallery from "./PhotoGallery";
import { searchPath, galleryImage } from "../posts";

const { TabPane } = Tabs;

function Home() {
  const [posts, setPost] = useState([]);
  const [activeTab, setActiveTab] = useState("image");
  const [searchOption, setSearchOption] = useState({
    type: SEARCH_KEY.all,
    keyword: "",
  });

  const handleSearch = (option) => setSearchOption(option);

  useEffect(() => {
    const controller = new AbortController();
    axios
      .get(BASE_URL + searchPath(searchOption), {
        signal: controller.signal,
        headers: { Authorization: `Bearer ${localStorage.getItem(TOKEN_KEY)}` },
      })
      .then(({ data }) => {
        if (controller.signal.aborted) return;
        if (!Array.isArray(data)) {
          message.error("Unexpected search response.");
          return;
        }
        setPost(data);
      })
      .catch(() => {
        if (!controller.signal.aborted) message.error("Could not fetch posts.");
      });
    return () => controller.abort();
  }, [searchOption]);

  const handleDelete = (id) => {
    setPost((current) =>
      current.filter((post) => post.postId == null || String(post.postId) !== id)
    );
  };

  const renderPosts = (type) => {
    const matching = posts.filter((item) => item.type === type);
    if (matching.length === 0) {
      return <div>No {type} posts found.</div>;
    }
    if (type === "image") {
      const imageArr = matching.map(galleryImage);

      return <PhotoGallery images={imageArr} onDelete={handleDelete} />;
    } else if (type === "video") {
      return (
        <Row gutter={32}>
          {matching.map((post) => (
            <Col span={8} key={post.url}>
              <video src={post.url} controls className="video-block" />
              <p>
                {post.user}: {post.message}
              </p>
            </Col>
          ))}
        </Row>
      );
    }
  };

  return (
    <div className="home">
      <SearchBar handleSearch={handleSearch} />
      <div className="display">
        <Tabs
          onChange={(key) => setActiveTab(key)}
          defaultActiveKey="image"
          activeKey={activeTab}
        >
          <TabPane tab="Images" key="image">
            {renderPosts("image")}
          </TabPane>
          <TabPane tab="Videos" key="video">
            {renderPosts("video")}
          </TabPane>
        </Tabs>
      </div>
    </div>
  );
}

export default Home;
