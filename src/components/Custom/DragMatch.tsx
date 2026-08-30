import React, { useState } from "react";

type Item = {
  id: string;
  label: string;
  correct?: boolean;
};

type ZoneItems = {
  [key: string]: Item[];
};

export default function DragMatch(props) {
  const questions = props.questions;
  const initialItems: Item[] = questions.initialItems;
  const targets = questions.targets;

  const [sourceItems, setSourceItems] = useState<Item[]>(initialItems);
  const [zoneItems, setZoneItems] = useState<ZoneItems>({});

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, id: string) => {
    e.dataTransfer.setData("text/plain", id);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, zoneId: string) => {
    e.preventDefault();
    const itemId = e.dataTransfer.getData("text/plain");
    const item = initialItems.find((i) => i.id === itemId);

    if (!item) return;

    const currentlyAssignedZone = Object.keys(zoneItems).find((zone) =>
      zoneItems[zone].some((i) => i.id === itemId)
    );

    // If dropping to source, remove from zone and add to source
    if (zoneId === "source") {
      if (currentlyAssignedZone) {
        setZoneItems((prev) => {
          const newZones: ZoneItems = {};
          for (const key in prev) {
            newZones[key] = prev[key].filter((i) => i.id !== itemId);
          }
          return newZones;
        });
        setSourceItems((prev) => [...prev, item]);
      }
      return;
    }

    // Prevent dropping into a zone that already has an item
    if (zoneItems[zoneId]?.length > 0) return;

    // If already assigned, do not allow moving to another zone
    if (currentlyAssignedZone) return;

    // Assign to the target zone
    const isCorrect = targets.find((t) => t.id === zoneId)?.match === itemId;

    setSourceItems((prev) => prev.filter((i) => i.id !== itemId));

    setZoneItems((prev) => ({
      ...prev,
      [zoneId]: [{ ...item, correct: isCorrect }],
    }));
  };

  const handleDragOver = (
    e: React.DragEvent<HTMLDivElement>,
    zoneId: string
  ) => {
    e.preventDefault();
    const scrollMargin = 50; // pixels
    const scrollSpeed = 20; // pixels per event

    const { clientY, clientX } = e;

    const windowHeight = window.innerHeight;
    const windowWidth = window.innerWidth;

    if (clientY < scrollMargin) {
      window.scrollBy(0, -scrollSpeed); // scroll up
    } else if (clientY > windowHeight - scrollMargin) {
      window.scrollBy(0, scrollSpeed); // scroll down
    }

    if (clientX < scrollMargin) {
      window.scrollBy(-scrollSpeed, 0); // scroll left
    } else if (clientX > windowWidth - scrollMargin) {
      window.scrollBy(scrollSpeed, 0); // scroll right
    }
  };

  const renderDraggable = (item: Item) => (
    <div
      key={item.id}
      draggable
      onDragStart={(e) => handleDragStart(e, item.id)}
      style={{
        padding: "5px",
        margin: "5px 0",
        background: item.correct ? "lightgreen" : "#dde",
        cursor: "grab",
        borderRadius: "5px",
        textAlign: "center",
      }}
    >
      {item.correct === true ? "✅" : item.correct === false ? "❌" : ""}{" "}
      {item.label}
    </div>
  );

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "10px",
        padding: "5px",
        maxWidth: "1000px",
        margin: "0 auto",
      }}
    >
      {/* Source Area */}
      <div
        id="source"
        onDragOver={(e) => handleDragOver(e, "source")}
        onDrop={(e) => handleDrop(e, "source")}
        style={{
          width: "400px",
          minHeight: "250px",
          border: "2px solid #ccc",
          padding: "5px",
          borderRadius: "8px",
          backgroundColor: "#f9f9f9",
        }}
      >
        <strong>{questions.sourceLabel}</strong>
        {sourceItems.map(renderDraggable)}
      </div>
      {/* Target Zones */}
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {targets.map((t) => (
          <div
            key={t.id}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => handleDrop(e, t.id)}
            style={{
              width: "400px",
              minHeight: "80px",
              padding: "5px",
              border: "2px dashed #aaa",
              borderRadius: "8px",
              backgroundColor: "#fff",
            }}
          >
            <strong>{t.label}</strong>
            {zoneItems[t.id]?.map(renderDraggable)}
          </div>
        ))}
      </div>
    </div>
  );
}
